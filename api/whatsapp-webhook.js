/**
 * Vercel Serverless Function: /api/whatsapp-webhook
 * Handles Webhook verification & incoming WhatsApp API messages.
 */

module.exports = async (req, res) => {
    // GET request used for Webhook Verification (WhatsApp / Meta Cloud API)
    if (req.method === 'GET') {
        const mode = req.query['hub.mode'];
        const token = req.query['hub.verify_token'];
        const challenge = req.query['hub.challenge'];

        const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || 'bfit_gym_vellore_secret_token';

        if (mode && token) {
            if (mode === 'subscribe' && token === VERIFY_TOKEN) {
                console.log('WHATSAPP_WEBHOOK_VERIFIED');
                return res.status(200).send(challenge);
            } else {
                return res.status(403).send('Forbidden: Token mismatch');
            }
        }
        return res.status(400).send('Bad Request');
    }

    // POST request handles incoming WhatsApp message notifications
    if (req.method === 'POST') {
        try {
            const body = req.body;
            console.log('Incoming WhatsApp Webhook Event:', JSON.stringify(body, null, 2));

            // Return 200 OK to acknowledge receipt of event from WhatsApp
            return res.status(200).json({ status: 'EVENT_RECEIVED' });
        } catch (error) {
            console.error('Error handling WhatsApp webhook:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    return res.status(405).json({ error: 'Method not allowed' });
};
