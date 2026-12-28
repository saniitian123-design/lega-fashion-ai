<?php
/**
 * Plugin Name: LEGA COD Per-Item Fee
 * Description: Adds the LEGA cash-on-delivery handling fee per item quantity.
 * Version: 1.0.0
 * Author: LEGA Fashion
 * Text Domain: lega-cod-fee
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Add ₹10 for each unit in the cart only when Cash on Delivery is selected.
 *
 * Before activation, confirm the GST/tax treatment of this handling fee with
 * the business accountant. The fee is non-taxable by default until confirmed.
 */
add_action('woocommerce_cart_calculate_fees', 'lega_add_cod_per_item_fee', 20, 1);

function lega_add_cod_per_item_fee($cart) {
    if (is_admin() && !defined('DOING_AJAX')) {
        return;
    }

    if (!$cart || !function_exists('WC') || !WC()->session) {
        return;
    }

    $payment_method = WC()->session->get('chosen_payment_method');

    if (isset($_POST['payment_method'])) {
        $posted_method = sanitize_text_field(wp_unslash($_POST['payment_method']));
        if ($posted_method !== '') {
            $payment_method = $posted_method;
        }
    }

    if ($payment_method !== 'cod') {
        return;
    }

    $quantity = (int) $cart->get_cart_contents_count();
    if ($quantity < 1) {
        return;
    }

    $fee = 10 * $quantity;
    $cart->add_fee(
        sprintf(
            /* translators: %d: number of product units in the cart */
            __('Cash on Delivery handling (%d items)', 'lega-cod-fee'),
            $quantity
        ),
        $fee,
        false
    );
}
