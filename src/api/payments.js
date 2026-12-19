// Consolidated Vercel Hobby-plan function for payment.
// Legacy /api/* URLs are mapped here by vercel.json rewrites.
const bkash_create = require('../lib/api-handlers/bkash-create.js');
const bkash_callback = require('../lib/api-handlers/bkash-callback.js');
const create_checkout_session = require('../lib/api-handlers/create-checkout-session.js');
const create_sslcommerz_session = require('../lib/api-handlers/create-sslcommerz-session.js');
const sslcommerz_callback = require('../lib/api-handlers/sslcommerz-callback.js');
const sslcommerz_ipn = require('../lib/api-handlers/sslcommerz-ipn.js');
const customer_portal = require('../lib/api-handlers/customer-portal.js');
const stripe_webhook = require('../lib/api-handlers/stripe-webhook.js');

const routes = {
  'bkash-create': bkash_create,
  'bkash-callback': bkash_callback,
  'create-checkout-session': create_checkout_session,
  'create-sslcommerz-session': create_sslcommerz_session,
  'sslcommerz-callback': sslcommerz_callback,
  'sslcommerz-ipn': sslcommerz_ipn,
  'customer-portal': customer_portal,
  'stripe-webhook': stripe_webhook
};

module.exports = async (req, res) => {
  const action = String(req.query?.action || '').trim();
  const handler = routes[action];
  if (!handler) {
    return res.status(404).json({
      error: `Unknown payment action.`,
      action: action || null
    });
  }
  return handler(req, res);
};
