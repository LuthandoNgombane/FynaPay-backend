// server.js
// =============================================================================
// ENTRY POINT
// This file sets up the Express server, middleware, and routes.
// =============================================================================

//LN Load the Express library which helps us build the web server easily
const express = require('express');
//LN Load the CORS library which allows different apps (like mobile phones) to talk to this server
const cors = require('cors');
//LN Load the Body Parser library which helps us read data sent in the message body
const bodyParser = require('body-parser');

//LN Import our own custom file that contains the actual logic for handling payments
const paymentController = require('./controllers/paymentController.js');

//LN Create the main application object for our web server
const app = express();
//LN Set the door number (port) the server listens on, using the system default or 3000
const PORT = process.env.PORT || 3000;

// --- Middleware ---
//LN Turn on the CORS tool so our future mobile app is allowed to connect here
app.use(cors());
//LN Turn on the JSON reader so the server can understand data sent in JSON format
app.use(bodyParser.json());

// --- Routes ---
//LN Tell the server to run the 'sendMoney' function when someone posts to this address
app.post('/api/pay/send', paymentController.sendMoney);

//LN Tell the server to run the 'handleWebhook' function when the bank updates us here
app.post('/api/webhooks/stitch', paymentController.handleWebhook);

// --- Start Server ---
//LN Start the server so it actively listens for messages on the chosen port
app.listen(PORT, () => {
    //LN Print a message to the console confirming the server is alive
    console.log(`Server running on port ${PORT}`);
    //LN Print the address to the console so we know where to test it
    console.log(`Test endpoint: POST http://localhost:${PORT}/api/pay/send`);
});