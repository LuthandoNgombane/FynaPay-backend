// controllers/paymentController.js
// =============================================================================
// CONTROLLER
// Validates incoming data and decides what to do with it.
// =============================================================================

const stitchService = require('../services/stitchService.js');

/**
 * Handles the "Send Money" request from the App.
 * 1. Validates that we have an amount and a recipient.
 * 2. Asks the Service to talk to the Bank.
 * 3. Returns a URL so the user can log in to their bank.
 */
exports.sendMoney = async (req, res) => {
    try {
        const { amount, recipientName, recipientShapId, senderName } = req.body;

        // 1. Basic Validation: Ensure required fields are present
        if (!amount || !recipientShapId) {
            return res.status(400).json({ error: "Amount and Recipient PayShap ID are required" });
        }

        console.log(`Creating P2P Payment: ${senderName} -> ${recipientName} (${recipientShapId})`);

        // 2. Call the Stitch Service (currently in Mock Mode)
        const paymentData = await stitchService.initiatePayShapPayment(
            amount, 
            `Sent to ${recipientName}`, 
            recipientShapId
        );

        // 3. Return the Authorization URL to the Frontend
        // The React Native app will open this 'url' in a WebView or Browser
        res.status(200).json({
            status: "pending",
            message: "Payment initiated. Redirect user to bank.",
            paymentId: paymentData.id,
            authUrl: paymentData.url 
        });

    } catch (error) {
        console.error("Payment Error:", error);
        res.status(500).json({ error: error.message });
    }
};

/**
 * Handles Webhooks from the Bank.
 * This function runs automatically when the bank server calls OUR server.
 */
exports.handleWebhook = (req, res) => {
    const event = req.body;
    
    console.log("Webhook Received:", event);

    // Check if this is the "Payment Completed" event
    if (event.type === 'payment.initiator.completed') {
        // TODO: Update database to set transaction status to "PAID"
        // TODO: Send Push Notification to Recipient
        console.log(`Payment ${event.id} successful!`);
    }

    // Always return 200 OK immediately so the bank knows we got the message
    res.status(200).send('Webhook received');
};