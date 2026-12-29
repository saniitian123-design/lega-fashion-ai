<?php
/**
 * Plugin Name: LEGA Product Manager API
 * Description: Private, token-protected WooCommerce product and media API for the LEGA catalogue.
 * Version: 1.0.0
 * Author: LEGA Fashion
 * Requires Plugins: woocommerce
 */

if (!defined('ABSPATH')) {
    exit;
}

final class LEGA_Product_Manager_API {
    const REST_NAMESPACE = 'lega-product-manager/v1';
    const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

    public static function boot() {
        add_action('rest_api_init', array(__CLASS__, 'register_routes'));
    }

    public static function register_routes() {
        register_rest_route(self::REST_NAMESPACE, '/mcp', array(
            'methods' => WP_REST_Server::CREATABLE,
            'callback' => array(__CLASS__, 'mcp_endpoint'),
            'permission_callback' => array(__CLASS__, 'authorize'),
        ));

        register_rest_route(self::REST_NAMESPACE, '/health', array(
            'methods' => WP_REST_Server::READABLE,
            'callback' => array(__CLASS__, 'health'),
            'permission_callback' => '__return_true',
        ));

        register_rest_route(self::REST_NAMESPACE, '/categories', array(
            'methods' => WP_REST_Server::READABLE,
            'callback' => array(__CLASS__, 'categories'),
            'permission_callback' => array(__CLASS__, 'authorize'),
        ));

        register_rest_route(self::REST_NAMESPACE, '/products', array(
            array(
                'methods' => WP_REST_Server::READABLE,
                'callback' => array(__CLASS__, 'list_products'),
                'permission_callback' => array(__CLASS__, 'authorize'),
                'args' => array(
                    'search' => array('type' => 'string', 'required' => false),
                    'per_page' => array('type' => 'integer', 'required' => false, 'default' => 100),
                ),
            ),
            array(
                'methods' => WP_REST_Server::CREATABLE,
                'callback' => array(__CLASS__, 'create_product'),
                'permission_callback' => array(__CLASS__, 'authorize'),
            ),
        ));

        register_rest_route(self::REST_NAMESPACE, '/products/(?P<id>\\d+)', array(
            array(
                'methods' => WP_REST_Server::READABLE,
                'callback' => array(__CLASS__, 'get_product'),
                'permission_callback' => array(__CLASS__, 'authorize'),
            ),
            array(
                'methods' => array('PATCH', 'PUT'),
                'callback' => array(__CLASS__, 'update_product'),
                'permission_callback' => array(__CLASS__, 'authorize'),
            ),
            array(
                'methods' => WP_REST_Server::DELETABLE,
                'callback' => array(__CLASS__, 'trash_product'),
                'permission_callback' => array(__CLASS__, 'authorize'),
            ),
        ));

        register_rest_route(self::REST_NAMESPACE, '/media', array(
            'methods' => WP_REST_Server::CREATABLE,
            'callback' => array(__CLASS__, 'upload_media'),
            'permission_callback' => array(__CLASS__, 'authorize'),
        ));
    }

    public static function authorize($request) {
        if (!defined('LEGA_PRODUCT_MANAGER_TOKEN') || !is_string(LEGA_PRODUCT_MANAGER_TOKEN) || strlen(LEGA_PRODUCT_MANAGER_TOKEN) < 32) {
            return new WP_Error('lega_api_not_configured', 'LEGA Product Manager API token is not configured in wp-config.php.', array('status' => 503));
        }

        $authorization = (string) $request->get_header('authorization');
        $supplied = '';
        if (stripos($authorization, 'Bearer ') === 0) {
            $supplied = trim(substr($authorization, 7));
        }
        if ($supplied === '') {
            $supplied = trim((string) $request->get_header('x-lega-product-token'));
        }

        if ($supplied === '' || !hash_equals(LEGA_PRODUCT_MANAGER_TOKEN, $supplied)) {
            return new WP_Error('lega_unauthorized', 'A valid LEGA Product Manager token is required.', array('status' => 401));
        }

        $rate_key = 'lega_pm_rate_' . hash('sha256', LEGA_PRODUCT_MANAGER_TOKEN . '|' . (string) $request->get_header('user_agent'));
        $count = (int) get_transient($rate_key);
        if ($count >= 180) {
            return new WP_Error('lega_rate_limited', 'Too many LEGA catalogue requests. Wait one minute and try again.', array('status' => 429));
        }
        set_transient($rate_key, $count + 1, MINUTE_IN_SECONDS);

        return true;
    }

    public static function health() {
        return rest_ensure_response(array(
            'status' => 'ok',
            'service' => 'LEGA Product Manager API',
            'woocommerce' => class_exists('WooCommerce'),
            'token_configured' => defined('LEGA_PRODUCT_MANAGER_TOKEN') && strlen((string) LEGA_PRODUCT_MANAGER_TOKEN) >= 32,
        ));
    }

    private static function require_woocommerce() {
        if (!class_exists('WooCommerce') || !function_exists('wc_get_product')) {
            return new WP_Error('lega_woocommerce_missing', 'WooCommerce is not active.', array('status' => 503));
        }
        return true;
    }

    private static function is_lega_product($product) {
        return $product instanceof WC_Product && strpos(strtoupper(trim((string) $product->get_sku())), 'LEGA-') === 0;
    }

    private static function product_data($product) {
        return array(
            'id' => $product->get_id(),
            'name' => $product->get_name(),
            'sku' => $product->get_sku(),
            'status' => $product->get_status(),
            'regular_price' => $product->get_regular_price(),
            'price' => $product->get_price(),
            'stock_status' => $product->get_stock_status(),
            'manage_stock' => $product->get_manage_stock(),
            'stock_quantity' => $product->get_stock_quantity(),
            'description' => $product->get_description(),
            'short_description' => $product->get_short_description(),
            'permalink' => get_permalink($product->get_id()),
            'images' => array_values(array_map(function($image_id) {
                return array('id' => $image_id, 'src' => wp_get_attachment_url($image_id), 'alt' => get_post_meta($image_id, '_wp_attachment_image_alt', true));
            }, array_filter(array_merge(array($product->get_image_id()), $product->get_gallery_image_ids())))),
            'tags' => array_map(function($term_id) {
                $term = get_term($term_id, 'product_tag');
                return $term && !is_wp_error($term) ? array('id' => $term->term_id, 'name' => $term->name, 'slug' => $term->slug) : null;
            }, $product->get_tag_ids()),
            'categories' => array_map(function($term_id) {
                $term = get_term($term_id, 'product_cat');
                return $term && !is_wp_error($term) ? array('id' => $term->term_id, 'name' => $term->name, 'slug' => $term->slug) : null;
            }, $product->get_category_ids()),
        );
    }

    public static function categories() {
        $ready = self::require_woocommerce();
        if (is_wp_error($ready)) return $ready;

        $terms = get_terms(array('taxonomy' => 'product_cat', 'hide_empty' => false, 'number' => 100));
        if (is_wp_error($terms)) return $terms;

        $result = array();
        foreach ($terms as $term) {
            $result[] = array('id' => (int) $term->term_id, 'name' => $term->name, 'slug' => $term->slug);
        }
        return rest_ensure_response($result);
    }

    public static function list_products($request) {
        $ready = self::require_woocommerce();
        if (is_wp_error($ready)) return $ready;

        $per_page = min(100, max(1, (int) $request->get_param('per_page')));
        $args = array(
            'limit' => $per_page,
            'status' => array('publish', 'draft', 'private', 'pending'),
            'orderby' => 'date',
            'order' => 'DESC',
            'return' => 'objects',
        );
        $search = sanitize_text_field((string) $request->get_param('search'));
        if ($search !== '') $args['s'] = $search;

        $products = wc_get_products($args);
        $result = array();
        foreach ($products as $product) {
            if (self::is_lega_product($product)) $result[] = self::product_data($product);
        }
        return rest_ensure_response($result);
    }

    public static function get_product($request) {
        $ready = self::require_woocommerce();
        if (is_wp_error($ready)) return $ready;

        $product = wc_get_product((int) $request['id']);
        if (!self::is_lega_product($product)) {
            return new WP_Error('lega_product_not_found', 'Product not found or SKU is not an approved LEGA SKU.', array('status' => 404));
        }
        return rest_ensure_response(self::product_data($product));
    }

    private static function approved_tag_id() {
        $term = get_term_by('slug', 'lega-approved', 'product_tag');
        if ($term && !is_wp_error($term)) return (int) $term->term_id;
        $created = wp_insert_term('LEGA Approved', 'product_tag', array('slug' => 'lega-approved'));
        if (is_wp_error($created)) return $created;
        return (int) $created['term_id'];
    }

    private static function set_publication_approval($product, $status) {
        $tag_id = self::approved_tag_id();
        if (is_wp_error($tag_id)) return $tag_id;
        $tag_ids = array_map('absint', $product->get_tag_ids());
        if ($status === 'publish') {
            $tag_ids[] = $tag_id;
        } else {
            $tag_ids = array_values(array_diff($tag_ids, array($tag_id)));
        }
        $product->set_tag_ids(array_values(array_unique($tag_ids)));
        return true;
    }

    private static function validate_sku($sku) {
        $sku = wc_clean((string) $sku);
        if (strpos(strtoupper($sku), 'LEGA-') !== 0) {
            return new WP_Error('lega_invalid_sku', 'Every managed product SKU must begin with LEGA-.', array('status' => 400));
        }
        $existing_id = wc_get_product_id_by_sku($sku);
        if ($existing_id) {
            return new WP_Error('lega_duplicate_sku', 'That SKU already exists. Use the existing product to update it.', array('status' => 409));
        }
        return $sku;
    }

    public static function create_product($request) {
        $ready = self::require_woocommerce();
        if (is_wp_error($ready)) return $ready;

        $body = $request->get_json_params();
        $name = sanitize_text_field($body['name'] ?? '');
        $sku = self::validate_sku($body['sku'] ?? '');
        $price = wc_format_decimal($body['regular_price'] ?? '');
        $category_id = absint($body['category_id'] ?? 0);

        if (is_wp_error($sku)) return $sku;
        if ($name === '' || $price === '' || (float) $price <= 0 || !$category_id) {
            return new WP_Error('lega_missing_fields', 'Product name, positive INR price, unique LEGA SKU and category_id are required.', array('status' => 400));
        }
        $category = get_term($category_id, 'product_cat');
        if (!$category || is_wp_error($category)) {
            return new WP_Error('lega_bad_category', 'Choose a valid category_id from the categories endpoint.', array('status' => 400));
        }

        $product = new WC_Product_Simple();
        $product->set_name($name);
        $product->set_sku($sku);
        $product->set_regular_price($price);
        $product->set_description(wp_kses_post($body['description'] ?? ''));
        $product->set_short_description(wp_kses_post($body['short_description'] ?? ''));
        $product->set_category_ids(array($category_id));
        $new_status = ($body['status'] ?? 'draft') === 'publish' ? 'publish' : 'draft';
        $product->set_status($new_status);
        $approval = self::set_publication_approval($product, $new_status);
        if (is_wp_error($approval)) return $approval;

        if (isset($body['stock_quantity'])) {
            $quantity = max(0, (int) $body['stock_quantity']);
            $product->set_manage_stock(true);
            $product->set_stock_quantity($quantity);
        } else {
            $product->set_manage_stock(false);
            $product->set_stock_status('outofstock');
        }

        $media_id = absint($body['media_id'] ?? 0);
        if ($media_id) {
            if (get_post_type($media_id) !== 'attachment' || !wp_attachment_is_image($media_id)) {
                return new WP_Error('lega_bad_media', 'media_id must refer to an image uploaded to the WordPress Media Library.', array('status' => 400));
            }
            $product->set_image_id($media_id);
        }

        $id = $product->save();
        if (!$id) return new WP_Error('lega_create_failed', 'WooCommerce could not create the product.', array('status' => 500));
        return new WP_REST_Response(self::product_data(wc_get_product($id)), 201);
    }

    public static function update_product($request) {
        $ready = self::require_woocommerce();
        if (is_wp_error($ready)) return $ready;

        $product = wc_get_product((int) $request['id']);
        if (!self::is_lega_product($product)) {
            return new WP_Error('lega_product_not_found', 'Product not found or SKU is not an approved LEGA SKU.', array('status' => 404));
        }
        $body = $request->get_json_params();

        if (array_key_exists('sku', $body) && strtoupper(trim((string) $body['sku'])) !== strtoupper($product->get_sku())) {
            return new WP_Error('lega_sku_locked', 'Existing product SKUs cannot be changed through this API.', array('status' => 400));
        }
        if (isset($body['name'])) $product->set_name(sanitize_text_field($body['name']));
        if (isset($body['regular_price'])) {
            $price = wc_format_decimal($body['regular_price']);
            if ($price === '' || (float) $price <= 0) return new WP_Error('lega_bad_price', 'Price must be greater than zero.', array('status' => 400));
            $product->set_regular_price($price);
        }
        if (isset($body['description'])) $product->set_description(wp_kses_post($body['description']));
        if (isset($body['short_description'])) $product->set_short_description(wp_kses_post($body['short_description']));
        if (isset($body['status'])) {
            $status = sanitize_key($body['status']);
            if (!in_array($status, array('draft', 'publish', 'private'), true)) return new WP_Error('lega_bad_status', 'Status must be draft, publish or private.', array('status' => 400));
            $product->set_status($status);
            $approval = self::set_publication_approval($product, $status);
            if (is_wp_error($approval)) return $approval;
        }
        if (isset($body['stock_quantity'])) {
            $quantity = max(0, (int) $body['stock_quantity']);
            $product->set_manage_stock(true);
            $product->set_stock_quantity($quantity);
        } elseif (isset($body['stock_status'])) {
            $stock_status = sanitize_key($body['stock_status']);
            if (!in_array($stock_status, array('instock', 'outofstock', 'onbackorder'), true)) return new WP_Error('lega_bad_stock', 'Invalid stock status.', array('status' => 400));
            $product->set_manage_stock(false);
            $product->set_stock_status($stock_status);
        }
        if (isset($body['category_id'])) {
            $category_id = absint($body['category_id']);
            if (!$category_id || !term_exists($category_id, 'product_cat')) return new WP_Error('lega_bad_category', 'Invalid category_id.', array('status' => 400));
            $product->set_category_ids(array($category_id));
        }
        if (isset($body['media_id'])) {
            $media_id = absint($body['media_id']);
            if (!$media_id || get_post_type($media_id) !== 'attachment' || !wp_attachment_is_image($media_id)) return new WP_Error('lega_bad_media', 'media_id must refer to an image in WordPress Media Library.', array('status' => 400));
            $product->set_image_id($media_id);
        }

        $product->save();
        return rest_ensure_response(self::product_data(wc_get_product($product->get_id())));
    }

    public static function trash_product($request) {
        $ready = self::require_woocommerce();
        if (is_wp_error($ready)) return $ready;

        if ($request->get_param('confirm') !== 'true') {
            return new WP_Error('lega_confirmation_required', 'Set confirm=true only after confirming the exact product name and SKU.', array('status' => 400));
        }
        $product = wc_get_product((int) $request['id']);
        if (!self::is_lega_product($product)) {
            return new WP_Error('lega_product_not_found', 'Product not found or SKU is not an approved LEGA SKU.', array('status' => 404));
        }
        $name = $product->get_name();
        $sku = $product->get_sku();
        $result = wp_trash_post($product->get_id());
        if (!$result) return new WP_Error('lega_trash_failed', 'WooCommerce could not move this product to trash.', array('status' => 500));
        return rest_ensure_response(array('trashed' => true, 'id' => (int) $request['id'], 'name' => $name, 'sku' => $sku, 'permanent' => false));
    }

    public static function upload_media($request) {
        $body = $request->get_json_params();
        $filename = sanitize_file_name($body['filename'] ?? 'lega-product-image');
        $mime = strtolower(sanitize_mime_type($body['mime_type'] ?? ''));
        $encoded = (string) ($body['base64_data'] ?? '');

        $allowed = array('image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp');
        if (!isset($allowed[$mime]) || $encoded === '') {
            return new WP_Error('lega_media_type', 'Only JPEG, PNG and WebP images are accepted.', array('status' => 400));
        }
        if (strlen($encoded) > (int) (self::MAX_IMAGE_BYTES * 1.4)) {
            return new WP_Error('lega_media_too_large', 'Image must be 4 MB or smaller.', array('status' => 413));
        }

        $binary = base64_decode($encoded, true);
        if ($binary === false || strlen($binary) > self::MAX_IMAGE_BYTES) {
            return new WP_Error('lega_media_invalid', 'Image data is invalid or exceeds 4 MB.', array('status' => 400));
        }
        $image_info = @getimagesizefromstring($binary);
        if (!$image_info || $image_info['mime'] !== $mime) {
            return new WP_Error('lega_media_invalid', 'Image contents do not match the declared image type.', array('status' => 400));
        }

        $extension = $allowed[$mime];
        if (pathinfo($filename, PATHINFO_EXTENSION) === '') $filename .= '.' . $extension;
        $upload = wp_upload_bits($filename, null, $binary);
        if (!empty($upload['error'])) {
            return new WP_Error('lega_upload_failed', sanitize_text_field($upload['error']), array('status' => 500));
        }

        $filetype = wp_check_filetype($upload['file'], null);
        $attachment_id = wp_insert_attachment(array(
            'post_mime_type' => $filetype['type'],
            'post_title' => sanitize_text_field(pathinfo($filename, PATHINFO_FILENAME)),
            'post_status' => 'inherit',
        ), $upload['file']);

        if (is_wp_error($attachment_id)) {
            @unlink($upload['file']);
            return $attachment_id;
        }

        require_once ABSPATH . 'wp-admin/includes/image.php';
        $metadata = wp_generate_attachment_metadata($attachment_id, $upload['file']);
        wp_update_attachment_metadata($attachment_id, $metadata);

        return new WP_REST_Response(array(
            'media_id' => (int) $attachment_id,
            'url' => wp_get_attachment_url($attachment_id),
            'mime_type' => $mime,
            'filename' => basename($upload['file']),
        ), 201);
    }

    private static function mcp_tools() {
        $empty = array('type' => 'object', 'properties' => (object) array());
        return array(
            array('name' => 'list_lega_products', 'description' => 'Search real WooCommerce products with LEGA- SKUs. Use before every update or removal.', 'inputSchema' => array('type' => 'object', 'properties' => array('search' => array('type' => 'string'), 'per_page' => array('type' => 'integer', 'minimum' => 1, 'maximum' => 100)))),
            array('name' => 'list_lega_categories', 'description' => 'Return real WooCommerce category IDs. Call before creating a product.', 'inputSchema' => $empty),
            array('name' => 'get_lega_product', 'description' => 'Read one product by ID. Only LEGA- SKUs are returned.', 'inputSchema' => array('type' => 'object', 'properties' => array('product_id' => array('type' => 'integer', 'minimum' => 1)), 'required' => array('product_id'))),
            array('name' => 'add_lega_product', 'description' => 'Create a real WooCommerce product. Requires unique LEGA- SKU, exact INR price and category ID. Defaults to draft and out of stock. Never invent product details.', 'inputSchema' => array('type' => 'object', 'properties' => array('name' => array('type' => 'string', 'minLength' => 1, 'maxLength' => 180), 'sku' => array('type' => 'string', 'pattern' => '^LEGA-'), 'regular_price' => array('type' => 'string'), 'category_id' => array('type' => 'integer', 'minimum' => 1), 'description' => array('type' => 'string'), 'short_description' => array('type' => 'string'), 'stock_quantity' => array('type' => 'integer', 'minimum' => 0), 'status' => array('type' => 'string', 'enum' => array('draft', 'publish')), 'media_id' => array('type' => 'integer')), 'required' => array('name', 'sku', 'regular_price', 'category_id'))),
            array('name' => 'update_lega_product', 'description' => 'Update after reading and matching exact SKU. Supports name, price, descriptions, stock, status, category and image. SKU is immutable.', 'inputSchema' => array('type' => 'object', 'properties' => array('product_id' => array('type' => 'integer', 'minimum' => 1), 'name' => array('type' => 'string'), 'regular_price' => array('type' => 'string'), 'description' => array('type' => 'string'), 'short_description' => array('type' => 'string'), 'stock_quantity' => array('type' => 'integer', 'minimum' => 0), 'stock_status' => array('type' => 'string', 'enum' => array('instock', 'outofstock', 'onbackorder')), 'status' => array('type' => 'string', 'enum' => array('draft', 'publish', 'private')), 'category_id' => array('type' => 'integer'), 'media_id' => array('type' => 'integer')), 'required' => array('product_id'))),
            array('name' => 'upload_lega_product_image', 'description' => 'Upload a real JPEG, PNG or WebP image (maximum 4 MB) to WordPress Media Library. Returns real media ID and URL.', 'inputSchema' => array('type' => 'object', 'properties' => array('filename' => array('type' => 'string'), 'mime_type' => array('type' => 'string', 'enum' => array('image/jpeg', 'image/png', 'image/webp')), 'base64_data' => array('type' => 'string', 'description' => 'Base64 image bytes without data URI prefix.')), 'required' => array('filename', 'mime_type', 'base64_data'))),
            array('name' => 'remove_lega_product', 'description' => 'Move an exact LEGA product to reversible WordPress trash. First show exact name and SKU and obtain explicit owner confirmation.', 'inputSchema' => array('type' => 'object', 'properties' => array('product_id' => array('type' => 'integer', 'minimum' => 1), 'confirm_exact_product' => array('type' => 'boolean', 'const' => true)), 'required' => array('product_id', 'confirm_exact_product'))),
        );
    }

    private static function mcp_result($value) {
        if (is_wp_error($value)) return array('isError' => true, 'content' => array(array('type' => 'text', 'text' => $value->get_error_message())));
        if ($value instanceof WP_REST_Response) {
            $status = $value->get_status();
            $value = $value->get_data();
            if ($status >= 400) return array('isError' => true, 'content' => array(array('type' => 'text', 'text' => wp_json_encode($value))));
        }
        return array('content' => array(array('type' => 'text', 'text' => wp_json_encode($value))), 'structuredContent' => is_array($value) ? $value : array('result' => $value));
    }

    public static function mcp_endpoint($request) {
        $body = $request->get_json_params();
        $id = is_array($body) ? ($body['id'] ?? null) : null;
        $method = is_array($body) ? (string) ($body['method'] ?? '') : '';
        if ($method === 'notifications/initialized' || $method === 'notifications/cancelled') return new WP_REST_Response(null, 202);
        if ($method === 'ping') return rest_ensure_response(array('jsonrpc' => '2.0', 'id' => $id, 'result' => (object) array()));
        if ($method === 'initialize') return rest_ensure_response(array('jsonrpc' => '2.0', 'id' => $id, 'result' => array('protocolVersion' => '2025-03-26', 'capabilities' => array('tools' => array('listChanged' => false)), 'serverInfo' => array('name' => 'lega-fashion-product-manager', 'version' => '1.0.0'), 'instructions' => 'Manage only real LEGA Fashion WooCommerce products with LEGA- SKUs. Read exact SKU before updates. New products default to draft and out of stock. Never invent details. Removal is reversible trash and requires explicit owner confirmation.')));
        if ($method === 'tools/list') return rest_ensure_response(array('jsonrpc' => '2.0', 'id' => $id, 'result' => array('tools' => self::mcp_tools())));
        if ($method !== 'tools/call') return rest_ensure_response(array('jsonrpc' => '2.0', 'id' => $id, 'error' => array('code' => -32601, 'message' => 'Method not found.')));

        $params = is_array($body['params'] ?? null) ? $body['params'] : array();
        $name = sanitize_key($params['name'] ?? '');
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : array();
        $result = null;
        switch ($name) {
            case 'list_lega_products':
                $inner = new WP_REST_Request('GET', '/' . self::REST_NAMESPACE . '/products');
                $inner->set_param('per_page', min(100, max(1, (int) ($args['per_page'] ?? 100))));
                if (!empty($args['search'])) $inner->set_param('search', sanitize_text_field($args['search']));
                $result = self::list_products($inner);
                break;
            case 'list_lega_categories':
                $result = self::categories();
                break;
            case 'get_lega_product':
                $product_id = absint($args['product_id'] ?? 0);
                $inner = new WP_REST_Request('GET', '/' . self::REST_NAMESPACE . '/products/' . $product_id);
                $inner->set_param('id', $product_id);
                $result = self::get_product($inner);
                break;
            case 'add_lega_product':
                $inner = new WP_REST_Request('POST', '/' . self::REST_NAMESPACE . '/products');
                $inner->set_header('content-type', 'application/json');
                $inner->set_body(wp_json_encode($args));
                $result = self::create_product($inner);
                break;
            case 'update_lega_product':
                $product_id = absint($args['product_id'] ?? 0);
                unset($args['product_id']);
                $inner = new WP_REST_Request('PATCH', '/' . self::REST_NAMESPACE . '/products/' . $product_id);
                $inner->set_param('id', $product_id);
                $inner->set_header('content-type', 'application/json');
                $inner->set_body(wp_json_encode($args));
                $result = self::update_product($inner);
                break;
            case 'upload_lega_product_image':
                $inner = new WP_REST_Request('POST', '/' . self::REST_NAMESPACE . '/media');
                $inner->set_header('content-type', 'application/json');
                $inner->set_body(wp_json_encode($args));
                $result = self::upload_media($inner);
                break;
            case 'remove_lega_product':
                if (($args['confirm_exact_product'] ?? false) !== true) {
                    $result = new WP_Error('lega_confirmation_required', 'Explicit confirmation for the exact product is required.', array('status' => 400));
                    break;
                }
                $product_id = absint($args['product_id'] ?? 0);
                $inner = new WP_REST_Request('DELETE', '/' . self::REST_NAMESPACE . '/products/' . $product_id);
                $inner->set_param('id', $product_id);
                $inner->set_param('confirm', 'true');
                $result = self::trash_product($inner);
                break;
            default:
                return rest_ensure_response(array('jsonrpc' => '2.0', 'id' => $id, 'error' => array('code' => -32602, 'message' => 'Unknown LEGA Product Manager tool.')));
        }
        return rest_ensure_response(array('jsonrpc' => '2.0', 'id' => $id, 'result' => self::mcp_result($result)));
    }

}

LEGA_Product_Manager_API::boot();
