## 💻 Complete Setup Guide

Follow these instructions sequentially to run the application locally.

### 1. Installation Setup
First, ensure you have Node.js installed on your machine. Then, install the project dependencies from the root directory:

```bash
npm install
```

### 2. Environment Variables (.env)
> **IMPORTANT:** The required `.env` file containing all the secret credentials, API keys, and Email SMTP settings **will be provided to you in the mail**. 

Once you receive the mail, place the `.env` file directly inside the `apps/api/` directory.

### 3. MongoDB Setup
The backend requires a MongoDB database to store users, tasks, and habits.

- **Option A (Recommended - Atlas):** Provide a valid MongoDB connection string inside the `.env` file provided in the mail under the key `MONGODB_URI`.
- **Option B (Zero-Config Memory Server):** If you do NOT provide a `MONGODB_URI` in the `.env` file, the backend is configured to automatically spin up a temporary, in-memory MongoDB instance for local development.

### 4. Backend Setup Guide
With dependencies installed and the `.env` file in place, you can start the API.

Open a new terminal and run:
```bash
cd apps/api
npm run dev
```
- The backend will start on `http://localhost:3000`.
- If using the memory server, you will see a `✅ MongoDB connected: localhost` log message.

### 5. Frontend Setup Guide
Finally, start the Expo development server to run the mobile application.

Open a new terminal and run:
```bash
cd apps/mobile
npx expo start
```
Once the Expo server starts, you can:
- Press **`w`** to open the app directly in your Web Browser.

---

## 📐 Architecture Highlights

- **Sync Engine**: When offline, mutations (like adding a task) are pushed to a `queueStore` and assigned temporary IDs. When the app detects network connectivity, it automatically processes the queue in the background.
- **Dynamic API Resolution**: The mobile app dynamically resolves the API URL. If running in a web browser, it connects to `localhost`. If running in an Android Emulator, it automatically routes to `10.0.2.2` to ensure seamless local development.
