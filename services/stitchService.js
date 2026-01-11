// services/stitchService.js
// =============================================================================
// SERVICE (MOCK MODE)
// Simulates the interaction with the Stitch Money API.
// Use this for testing without real banking credentials.
// =============================================================================

// NOTE: When going live, We will uncomment axios and use real credentials from .env
// const axios = require('axios'); 
// require('dotenv').config();

/**
 * Simulates creating a payment request on the Stitch network.
 * @param {string} amount - The amount to send (e.g., "150.00")
 * @param {string} payerRef - Reference for the sender's statement
 * @param {string} beneficiaryShapId - The recipient's PayShap ID (e.g., email or phone)
 */
async function initiatePayShapPayment(amount, payerRef, beneficiaryShapId) {
    console.log("--- MOCK BANK PAYMENT INITIATED ---");
    console.log(`Amount: R${amount}`);
    console.log(`To: ${beneficiaryShapId}`);
    
    // Simulate a short network delay (1 second) to feel like a real API
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return fake success data structure that matches the real Stitch API
    return {
        id: "payment_" + Math.random().toString(36).substr(2, 9), // Random fake ID
        url: "https://mock-bank.com/authorize?amount=" + amount   // Fake auth URL
    };
}

module.exports = { initiatePayShapPayment };