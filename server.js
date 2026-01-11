// server.js
// =============================================================================
// ENTRY POINT
// This file sets up the Express server, middleware, and routes.
// =============================================================================

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import our Payment Controller to handle logic
const paymentController = require('./controllers/paymentController.js');

const app = express();
// Use the system port (for deployment) or 3000 for local development
const PORT = process.env.PORT || 3000;

// --- Middleware ---
// CORS allows our future React Native app to talk to this backend
app.use(cors());
// BodyParser allows us to read JSON data sent in POST requests
app.use(bodyParser.json());

// --- Routes ---
// 1. Payment Route: Frontend calls this to start a payment
app.post('/api/pay/send', paymentController.sendMoney);

// 2. Webhook Route: The Bank (Stitch) calls this to tell us payment succeeded
app.post('/api/webhooks/stitch', paymentController.handleWebhook);

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Test endpoint: POST http://localhost:${PORT}/api/pay/send`);
});