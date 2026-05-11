# Indiana Roofing Restoration App

## Deployment to Vercel

This app is ready to be deployed to Vercel.

### Steps to Deploy:
1. Connect your repository to Vercel.
2. The framework should automatically be detected as **Vite**.
3. Build Command: `npm run build`
4. Output Directory: `dist`

### Environment Variables
You MUST configure the following Environment Variables in your Vercel project settings before deploying:

- `GEMINI_API_KEY`: Your Google Gemini API Key (required for the Chatbot)
- `VITE_GAS_WEB_APP_URL`: Your Google Apps Script Web App URL (required for the Contact form and Chatbot lead generation)

Once deployed, the `vercel.json` file ensures that routing handles all URLs to support the single-page application experience.
