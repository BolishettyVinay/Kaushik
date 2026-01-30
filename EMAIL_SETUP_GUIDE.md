# Email Setup Guide for Unanswered Questions

## Setup Instructions using EmailJS (Free & Easy)

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email

### Step 2: Add Email Service
1. In the EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email
5. Copy the **Service ID** (e.g., "service_abc123")

### Step 3: Create Email Template
1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Set up the template with these variables:
   ```
   Subject: Unanswered Question from Chatbot
   
   Content:
   A user asked a question that the chatbot couldn't answer:
   
   Question: {{user_question}}
   Timestamp: {{timestamp}}
   
   Please review and consider adding this to the FAQ.
   ```
4. Copy the **Template ID** (e.g., "template_xyz789")

### Step 4: Get Public Key
1. Go to **Account** > **General**
2. Find and copy your **Public Key** (e.g., "abc123xyz")

### Step 5: Update ChatBubble.jsx
Open `src/components/ChatBubble.jsx` and replace these values around line 17-22:

```javascript
const serviceID = "YOUR_SERVICE_ID"; // Replace with your Service ID
const templateID = "YOUR_TEMPLATE_ID"; // Replace with your Template ID
const publicKey = "YOUR_PUBLIC_KEY"; // Replace with your Public Key

const templateParams = {
  to_email: "your-email@example.com", // Replace with your email
  user_question: question,
  timestamp: new Date().toLocaleString(),
};
```

### Step 6: Test
1. Start your app: `npm start`
2. Open the chatbot
3. Ask a question that doesn't have an answer
4. Check your email inbox for the notification

---

## Alternative: Using a Backend (More Advanced)

If you prefer to use a backend server with Nodemailer, I can help you set up:
1. Express.js server
2. Nodemailer configuration
3. API endpoint for sending emails

Let me know if you'd like this approach instead!

---

## Troubleshooting

### Emails not sending?
- Check browser console for errors
- Verify all IDs are correct in ChatBubble.jsx
- Ensure your EmailJS account is active
- Check EmailJS dashboard for failed sends

### Want to customize the email?
- Modify the `templateParams` in ChatBubble.jsx
- Update the template in EmailJS dashboard
- Add more variables as needed (user IP, browser info, etc.)
