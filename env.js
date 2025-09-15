// PLEASE NOTE: This is a configuration file for running the app locally.
// In a real-world production application, you would use a backend proxy or a
// build process to handle API keys securely.

// --- INSTRUCTIONS ---
// 1. Get your API key from Google AI Studio: https://aistudio.google.com/app/apikey
// 2. Replace "YOUR_API_KEY" below with your actual API key.

window.process = {
  env: {
    API_KEY: "YOUR_API_KEY",
  },
};
