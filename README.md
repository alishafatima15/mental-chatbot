Mental Chatbot — Mind Care 360
===============================

This is a ready-to-deploy static web app + Vercel serverless function that uses the Hugging Face Inference API.

What you need (very simple)
1. A Hugging Face account and a token:
   - Go to https://huggingface.co/settings/tokens
   - Create a new token (choose 'read' scope) and copy it.

2. Deploy on Vercel (3 clicks)
   - Go to https://vercel.com and sign in.
   - Click 'New Project' → choose 'Import Git Repository' OR drag & drop this ZIP on Vercel (manual upload).
   - If importing from GitHub: push this folder to a GitHub repo and import it.
   - IMPORTANT: In the Vercel project settings, add an Environment Variable:
       Key: HUGGINGFACE_API_KEY
       Value: <paste your Hugging Face token here>
   - Deploy.

3. Test
   - Open the deployed URL (vercel gives one).
   - Type messages; the bot will reply using the Hugging Face model.

Notes & Troubleshooting
- Free HF inference has limits. If you see 'cannot generate' or rate-limit errors, try again after some time or use a different model.
- If you prefer a different model, edit api/chat.js and replace the model in the fetch URL.

Files included:
- index.html
- style.css
- script.js
- api/chat.js
- package.json
