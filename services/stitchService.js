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
//LN Define a function that pretends to start a payment so we can test without real money
async function initiatePayShapPayment(amount, payerRef, beneficiaryShapId) {
    //LN Print a divider to the console so we can easily see where the mock payment starts
    console.log("--- MOCK BANK PAYMENT INITIATED ---");
    //LN Print the amount of money being sent to the console
    console.log(`Amount: R${amount}`);
    //LN Print the recipient's ID to the console
    console.log(`To: ${beneficiaryShapId}`);
    
    // Simulate a short network delay (1 second) to feel like a real API
    //LN Pause the code for one second to make it feel like a real internet connection
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Return fake success data structure that matches the real Stitch API
    //LN Send back a bundle of fake data that looks exactly like a real bank response
    return {
        //LN Generate a random string of text to act as a fake transaction ID
        id: "payment_" + Math.random().toString(36).substr(2, 9), // Random fake ID
        //LN Create a fake web link that we would normally send to the user to log in
        url: "https://mock-bank.com/authorize?amount=" + amount   // Fake auth URL
    };
}

//LN Export this function so other files in our project can use it
module.exports = { initiatePayShapPayment };