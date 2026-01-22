// controllers/paymentController.js
// =============================================================================
// CONTROLLER
// Validates incoming data and decides what to do with it.
// =============================================================================

//LN Import the helper file that handles the actual communication with the bank
const stitchService = require('../services/stitchService.js');

/**
 * Handles the "Send Money" request from the App.
 * Validates that we have an amount and a recipient.
 * Asks the Service to talk to the Bank.
 * Returns a URL so the user can log in to their bank.
 */
//LN Define the main function that runs when a user tries to send money
exports.sendMoney = async (req, res) => {
    //LN Start a safe block of code to catch any errors that might happen
    try {
        //LN Pull out the specific payment details sent by the user
        const { amount, recipientName, recipientShapId, senderName } = req.body;

        //LN Check if the user forgot to provide the amount or the recipient ID
        if (!amount || !recipientShapId) {
            //LN Stop the process and send an error message if data is missing
            return res.status(400).json({ error: "Amount and Recipient PayShap ID are required" });
        }

        //LN Print a message to the console to track who is paying whom
        console.log(`Creating P2P Payment: ${senderName} -> ${recipientName} (${recipientShapId})`);

        //LN Ask our service file to contact the bank and start the transaction
        const paymentData = await stitchService.initiatePayShapPayment(
            amount, 
            `Sent to ${recipientName}`, 
            recipientShapId
        );

        // The React Native app will open this 'url' in a WebView or Browser
        //LN Send a success message back to the phone app with the bank link
        res.status(200).json({
            //LN Indicate that the payment is currently waiting for user action
            status: "pending",
            //LN Add a readable message explaining what happens next
            message: "Payment initiated. Redirect user to bank.",
            //LN Include the unique ID for this payment
            paymentId: paymentData.id,
            //LN Include the web link the user must visit to approve the payment
            authUrl: paymentData.url 
        });

    //LN Catch any crashes or errors that occurred in the code above
    } catch (error) {
        //LN Print the error details to the console so we can debug it
        console.error("Payment Error:", error);
        //LN Send a server error message back to the user
        res.status(500).json({ error: error.message });
    }
};

/**
 * Handles Webhooks from the Bank.
 * This function runs automatically when the bank server calls OUR server.
 */
//LN Define the function that listens for status updates sent by the bank
exports.handleWebhook = (req, res) => {
    //LN Grab the data the bank sent us in the body of their message
    const event = req.body;
    
    //LN Print the bank's message to the console so we can see what happened
    console.log("Webhook Received:", event);

    //LN Check if this specific message means the money transfer is finished
    if (event.type === 'payment.initiator.completed') {

        //LN Print a success message confirming the payment went through
        console.log(`Payment ${event.id} successful!`);
    }

    //LN Immediately reply to the bank saying we received their update
    res.status(200).send('Webhook received');
};