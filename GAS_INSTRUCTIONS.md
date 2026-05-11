# Google Apps Script Setup Instructions

To make the Contact Form work and automatically send a Thank You email, you need to set up a Google Apps Script.

## 1. Prepare Your Google Sheet
1. Create a new Google Sheet at [sheets.google.com](https://sheets.google.com/).
2. Add the following columns across the first row for neatness (optional): **Date**, **Name**, **Email**, **Phone**, **Details**.
3. Look at the URL of your sheet to find the "Sheet ID". It will look like this: `https://docs.google.com/spreadsheets/d/`**YOUR_GOOGLE_SHEET_ID**`/edit`. Copy that ID.

## 2. Create the Script
1. Go to [script.google.com](https://script.google.com/) and create a **New Project**.
2. Delete any existing code and paste the code from the `Code.gs` file found in the root of this project.
3. Keep the notification email as `spservicesgroupinc@gmail.com` or replace it if needed.
4. Open the `Code.gs` file in your Google Apps Script project and replace `'YOUR_GOOGLE_SHEET_ID'` with the Sheet ID you copied in Step 1.

## 3. Deploy the Script
1. Click the **Deploy** button in the top right corner and select **New deployment**.
2. Next to "Select type", click the gear icon and check **Web app**.
3. Under **Configuration**:
   - Give it any Description (e.g., "Roofing Contact Form").
   - Under **Execute as**, select **Me**.
   - Under **Who has access**, select **Anyone**.
4. Click **Deploy**. (You will be prompted to authorize access to your Google Account so it can send emails on your behalf. Follow the prompts and click "Allow", bypassing the safety warning by clicking "Advanced").
5. Copy the generated **Web app URL**.

## 4. Connect to Your Website
In the AI Studio interface (or in your deployed app environment variables), open your `.env` or Secrets configuration, and set the value of `VITE_GAS_WEB_APP_URL` to the **Web app URL** you copied in Step 3.
