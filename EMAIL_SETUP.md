# SA9R Email Order System Setup

## Overview
The SA9R store now sends orders directly to your email (sarkeni324@gmail.com) automatically when customers place orders. No WhatsApp needed!

## How It Works
1. Customer fills in their details (Name, Phone, Address) on the product page
2. Customer clicks "Add to Cart" to proceed
3. Customer reviews the cart and clicks "Proceed to Checkout"
4. Customer confirms their details and clicks "Validate Order"
5. Order is sent directly to your email automatically
6. Customer sees a success message with their order ID

## Setup Instructions

### Step 1: Get a Resend API Key (Free)

1. Go to https://resend.com
2. Sign up for a free account
3. Go to your API Keys section
4. Copy your API key

### Step 2: Add Environment Variable

Add this to your `.env` file in the root directory:

```
RESEND_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the API key from Step 1.

### Step 3: Restart the Development Server

```bash
pnpm dev
```

## Email Configuration

- **Email Recipient**: sarkeni324@gmail.com
- **Email Subject**: New Order - SA9R - [Order ID]
- **Email Format**: HTML with formatted order details

## What Information is Sent

Each order email includes:
- Order ID
- Customer Name
- Customer Phone Number
- Customer Address
- Product Name, Quantity, and Price
- Total Amount in MAD
- Order Timestamp

## Alternative Email Services

If you prefer a different email service, the code can be easily modified to use:
- **SendGrid** - Popular, free tier available
- **Mailgun** - Developer-friendly
- **Gmail with Nodemailer** - Requires app password
- **AWS SES** - For high volume

## Testing

To test the system:
1. Go to a product page
2. Fill in your test details
3. Add to cart
4. Proceed to checkout
5. Validate the order
6. Check your email for the order confirmation

## Troubleshooting

**Orders not being sent?**
- Check that RESEND_API_KEY is set in .env
- Check server logs for errors
- Verify email address is correct
- Check spam folder

**Backend logs show email errors?**
- Make sure the API key is valid
- Check that the Resend service is working
- Try getting a new API key from Resend

## No Email Service Configured?

If you don't set up an email service, orders will still be:
- Logged to the server console
- Returned as successful to the user
- You can implement logging to a database instead

Contact support if you need help setting up a different email service!
