# Custom LinkedIn Banner Generator

This application uses the Gemini API to generate a custom LinkedIn banner based on your skills and experience.

## Setup

To run this application on your local PC, you need to configure your API key and run a local web server.

### 1. Configure Your API Key

The application needs a Google Gemini API key to function.

1.  **Get an API key** from Google AI Studio: [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2.  Open the `env.js` file in a text editor.
3.  Replace the placeholder text `"YOUR_API_KEY"` with your actual API key.
4.  Save the `env.js` file.

**Important**: Do not share this key publicly or commit it to version control.

### 2. Run a Local Web Server

Due to web browser security policies (CORS), you cannot run this application by simply opening the `index.html` file from your filesystem. You need to serve the files from a local web server.

If you have Python installed, you can use its built-in server. Open your terminal or command prompt, navigate to the project's root directory (where `index.html` is located), and run:

**For Python 3:**
```bash
python -m http.server
```

**For Python 2:**
```bash
python -m SimpleHTTPServer
```

If you have Node.js and npm installed, you can use the `serve` package:
```bash
npx serve
```

Once the server is running, it will give you a local URL, usually `http://localhost:8000` or `http://localhost:3000`. Open this URL in your web browser to use the application.
