# Fynapay Backend (Prototype)

Fynapay is a Node.js/Express backend service designed to process Peer-to-Peer (P2P) payments using the **PayShap** instant payment rails. 

Currently, this project runs in **Mock Mode**, simulating the interaction with the Stitch Money API. This allows developers to build and test the frontend (React Native) and database logic without requiring live banking credentials or moving real funds.

## 🚀 Features
* **REST API Architecture:** Clean separation of concerns (Controllers, Services, Routes).
* **Payment Initiation:** Simulates sending money to a PayShap ID (e.g., `user@bank`).
* **Webhook Handling:** Ready to receive real-time payment confirmations from the bank.
* **Mock Banking Service:** Built-in simulation for instant testing.

## 🛠️ Installation

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/LuthandoNgombane/fynapay.git](https://github.com/LuthandoNgombane/fynapay.git)
    cd fynapay
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Start the Server**
    ```bash
    node server.js
    ```
    *The server will start on http://localhost:3000*

## 🧪 How to Test (Using HTTPie)

Since the server uses **POST** requests, you cannot test it in a regular browser address bar. We recommend using [HTTPie](https://httpie.io/) or Postman.

### 1. Test Payment Initiation
This endpoint simulates a user sending money.

* **Method:** `POST`
* **URL:** `http://localhost:3000/api/pay/send`
* **Body (JSON):**
    ```json
    {
      "amount": "150.00",
      "recipientName": "Sasha",
      "recipientShapId": "sasha@absa.co.za",
      "senderName": "Luthando"
    }
    ```
* **Expected Response:** `200 OK` with an `authUrl` (fake bank link).

### 2. Test Webhook (Payment Confirmation)
This endpoint simulates the bank telling your server "The money has arrived."

* **Method:** `POST`
* **URL:** `http://localhost:3000/api/webhooks/stitch`
* **Body (JSON):**
    ```json
    {
      "id": "payment_test123",
      "type": "payment.initiator.completed",
      "amount": "150.00"
    }
    ```
* **Expected Response:** `200 OK` "Webhook received".
* **Check Terminal:** You should see `Payment payment_test123 successful!` in your VS Code terminal.

## 📂 Project Structure

* `server.js` - Entry point. Sets up the Express server and routes.
* `controllers/` - Handles the logic for incoming requests.
* `services/` - External API integration (currently mocked for Stitch Money).

## 🛡️ License
ISC
