# Email Setup Guide for Contact Form

Your contact form is now configured to send emails to `pragya0326@gmail.com` using EmailJS. Follow these steps to complete the setup:

## Step 1: Install Dependencies

Run this command in your portfolio directory:

```bash
npm install
```

## Step 2: Sign Up for EmailJS

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Click **Sign Up** and create a free account
3. Verify your email address

## Step 3: Create an Email Service

1. Log in to your EmailJS dashboard
2. Go to **Email Services** in the left menu
3. Click **Add New Service**
4. Select **Gmail** as your service provider
5. Name it (e.g., "Gmail Service")
6. Connect your Gmail account (pragya0326@gmail.com)
7. Copy your **Service ID** (looks like: `service_xxxxx`)

## Step 4: Create an Email Template

1. Go to **Email Templates** in the left menu
2. Click **Create New Template**
3. Name it (e.g., "Portfolio Contact Form")
4. Use this template content:

**Subject:** New Contact Form Submission from {{from_name}}

**HTML Content:**
```html
<p>You have received a new message from your portfolio website.</p>
<p><strong>From:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
```

5. Save the template and copy your **Template ID** (looks like: `template_xxxxx`)

## Step 5: Get Your Public Key

1. Go to **Account** in the top right menu
2. Go to **API Keys** tab
3. Copy your **Public Key**

## Step 6: Update Contact.js

1. Open `src/components/Contact.js`
2. Find these two lines at the top of the `useEffect`:
   ```javascript
   emailjs.init('YOUR_PUBLIC_KEY_HERE');
   ```
   Replace `YOUR_PUBLIC_KEY_HERE` with your actual public key

3. Find the `emailjs.send()` call:
   ```javascript
   emailjs.send('YOUR_SERVICE_ID_HERE', 'YOUR_TEMPLATE_ID_HERE', templateParams)
   ```
   Replace:
   - `YOUR_SERVICE_ID_HERE` with your Service ID
   - `YOUR_TEMPLATE_ID_HERE` with your Template ID

## Step 7: Test It Out

1. Run your portfolio:
   ```bash
   npm start
   ```

2. Go to the Contact page
3. Fill out the form and click "Send Message"
4. You should receive an email at `pragya0326@gmail.com`

## Example After Setup

Your Contact.js should look like:
```javascript
useEffect(() => {
  emailjs.init('public_abc123xyz'); // Your actual public key
}, []);

// ...

emailjs.send('service_abc123xyz', 'template_abc123xyz', templateParams)
```

## Troubleshooting

- **Email not received?** Make sure you verified your email in step 2
- **Template variables not showing?** Check that the variable names match exactly: `{{from_name}}`, `{{from_email}}`, `{{message}}`
- **Getting errors?** Check the browser console (F12) for error messages

## Free Plan Limitations

EmailJS free plan includes:
- 200 emails per month
- Unlimited email templates
- Perfect for a portfolio website

That's it! Your contact form is now fully functional.
