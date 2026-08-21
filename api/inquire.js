/**
 * Vercel Serverless Function: /api/inquire
 * Handles form inquiries, booking requests, and forwards details.
 */

module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, error: 'Method not allowed' });
    }

    try {
        const { name, phone, interest, preferredTime, notes } = req.body || {};

        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                error: 'Name and phone number are required.'
            });
        }

        // Format message for WhatsApp redirect link
        const whatsappNumber = "917418531231";
        const messageText = `Hi B FIT Gym! My name is ${name}. Phone: ${phone}. I am interested in: ${interest || 'General Membership'}. ${notes ? 'Notes: ' + notes : ''}`;
        const encodedMessage = encodeURIComponent(messageText);
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

        return res.status(200).json({
            success: true,
            message: 'Inquiry received successfully! Our Katpadi team will reach out shortly.',
            data: {
                name,
                phone,
                interest: interest || 'General Membership',
                preferredTime: preferredTime || 'Flexible',
                notes: notes || ''
            },
            whatsappUrl: whatsappUrl
        });
    } catch (err) {
        console.error('Inquire API Error:', err);
        return res.status(500).json({ success: false, error: 'Internal server error' });
    }
};
