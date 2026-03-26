import { RequestHandler } from "express";

interface OrderRequest {
  customerName: string;
  phone: string;
  address: string;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
}

// Function to send email via external service
async function sendOrderEmail(
  customerName: string,
  phone: string,
  address: string,
  items: OrderRequest["items"],
  total: number,
  orderId: string
) {
  // Format order details
  const itemsList = items
    .map((item) => `• ${item.name} × ${item.quantity} = ${item.price * item.quantity} MAD`)
    .join("\n");

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #000; color: #fff; padding: 20px; text-align: center; }
    .content { padding: 20px; border: 1px solid #ddd; }
    .section { margin: 20px 0; }
    .label { font-weight: bold; color: #000; }
    .total { font-size: 18px; font-weight: bold; color: #FF0000; margin-top: 10px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>SA9R</h1>
      <p>New Order Received</p>
    </div>
    <div class="content">
      <div class="section">
        <div class="label">Order ID:</div>
        <p>${orderId}</p>
      </div>

      <div class="section">
        <div class="label">Customer Information:</div>
        <p>
          Name: ${customerName}<br>
          Phone: ${phone}<br>
          Address: ${address}
        </p>
      </div>

      <div class="section">
        <div class="label">Order Details:</div>
        <p style="white-space: pre-wrap;">${itemsList}</p>
        <div class="total">Total: ${total} MAD</div>
      </div>

      <div class="section" style="color: #666; font-size: 12px;">
        <p>This order was placed through the SA9R online store at ${new Date().toLocaleString()}</p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();

  // Try to send via external email service
  try {
    // Using Resend API (free tier available)
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: "orders@sa9r.com",
          to: "sarkeni324@gmail.com",
          subject: `New Order - SA9R - ${orderId}`,
          html: htmlContent,
        }),
      });

      if (response.ok) {
        return { success: true, message: "Email sent successfully" };
      }
    }

    // Fallback: Just log the order
    console.log("Order received (email service not configured):", {
      customerName,
      phone,
      address,
      items,
      total,
      orderId,
      timestamp: new Date().toISOString(),
    });

    return { success: true, message: "Order received" };
  } catch (error) {
    console.error("Error sending email:", error);
    throw error;
  }
}

export const handleSendOrder: RequestHandler = async (req, res) => {
  try {
    const { customerName, phone, address, items, total } = req.body as OrderRequest;

    // Validate required fields
    if (!customerName || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({ error: "Missing required order information" });
    }

    const orderId = `SA9R-${Date.now()}`;

    // Send email
    await sendOrderEmail(customerName, phone, address, items, total, orderId);

    res.json({
      success: true,
      message: "Order received successfully",
      orderId,
    });
  } catch (error) {
    console.error("Error processing order:", error);
    res.status(500).json({ error: "Failed to process order" });
  }
};
