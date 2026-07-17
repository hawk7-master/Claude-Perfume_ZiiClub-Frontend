// ===== Email Utility =====
const nodemailer = require('nodemailer');

// Create transporter (configure in .env)
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Welcome email after signup
const sendWelcomeEmail = async (userEmail, userName) => {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Cloudé Perfumes" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: '✨ Welcome to Cloudé Perfumes',
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e8ddd3; padding: 40px;">
          <h1 style="text-align:center; color: #c98595; font-size: 28px; letter-spacing: 6px;">CLOUDÉ</h1>
          <p style="text-align:center; color: #8a7a6e; font-size: 11px; letter-spacing: 4px;">PERFUMES</p>
          <hr style="border: 1px solid #1a1a1a; margin: 30px 0;">
          <h2 style="color: #e8ddd3; font-weight: 300;">Welcome, ${userName || 'Fragrance Lover'}</h2>
          <p style="line-height: 1.8; color: #a89a8e;">
            You've unlocked access to the world of Cloudé — where every scent tells a story of
            elegance, mystery, and timeless luxury.
          </p>
          <p style="line-height: 1.8; color: #a89a8e;">
            Explore our curated collections, discover your signature fragrance, and let the
            art of perfumery elevate your everyday moments.
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="#" style="display: inline-block; padding: 14px 40px; background: linear-gradient(135deg, #c98595, #b07085); color: #fff; text-decoration: none; letter-spacing: 3px; font-size: 12px;">
              EXPLORE THE COLLECTION
            </a>
          </div>
          <hr style="border: 1px solid #1a1a1a; margin: 30px 0;">
          <p style="text-align: center; font-size: 11px; color: #5a5a5a;">
            © 2026 Cloudé Perfumes. Crafted with ethereal elegance.
          </p>
        </div>
      `
    });
    console.log(`📧 Welcome email sent to ${userEmail}`);
  } catch (error) {
    console.log(`⚠️ Email send failed: ${error.message}`);
    // Don't throw — email failure shouldn't block signup
  }
};

// Order confirmation email
const sendOrderEmail = async (userEmail, orderData) => {
  try {
    const transporter = createTransporter();
    const productList = orderData.products.map(p =>
      `<tr>
        <td style="padding: 8px; border-bottom: 1px solid #1a1a1a; color: #e8ddd3;">${p.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #1a1a1a; color: #c98595;">×${p.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #1a1a1a; color: #e8ddd3;">₹${p.price}</td>
      </tr>`
    ).join('');

    await transporter.sendMail({
      from: `"Cloudé Perfumes" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: `🛍️ Order Confirmed — Cloudé #${orderData._id.toString().slice(-6).toUpperCase()}`,
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e8ddd3; padding: 40px;">
          <h1 style="text-align:center; color: #c98595; font-size: 28px; letter-spacing: 6px;">CLOUDÉ</h1>
          <p style="text-align:center; color: #8a7a6e; font-size: 11px; letter-spacing: 4px;">ORDER CONFIRMATION</p>
          <hr style="border: 1px solid #1a1a1a; margin: 30px 0;">
          <h2 style="color: #e8ddd3; font-weight: 300;">Thank you for your order!</h2>
          <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
            <thead>
              <tr style="color: #8a7a6e; font-size: 11px; letter-spacing: 2px;">
                <th style="text-align: left; padding: 8px;">PRODUCT</th>
                <th style="text-align: left; padding: 8px;">QTY</th>
                <th style="text-align: left; padding: 8px;">PRICE</th>
              </tr>
            </thead>
            <tbody>${productList}</tbody>
          </table>
          <p style="text-align: right; font-size: 18px; color: #c98595; margin-top: 20px;">
            Total: ₹${orderData.totalPrice}
          </p>
          <hr style="border: 1px solid #1a1a1a; margin: 30px 0;">
          <p style="text-align: center; font-size: 11px; color: #5a5a5a;">
            © 2026 Cloudé Perfumes. Crafted with ethereal elegance.
          </p>
        </div>
      `
    });
    console.log(`📧 Order confirmation sent to ${userEmail}`);
  } catch (error) {
    console.log(`⚠️ Order email failed: ${error.message}`);
  }
};

// Suggestion thank-you email
const sendSuggestionEmail = async (userEmail, userName) => {
  try {
    const transporter = createTransporter();
    await transporter.sendMail({
      from: `"Cloudé Perfumes" <${process.env.EMAIL_USER}>`,
      to: userEmail,
      subject: '💌 Thank you for your feedback — Cloudé',
      html: `
        <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #0a0a0a; color: #e8ddd3; padding: 40px;">
          <h1 style="text-align:center; color: #c98595; font-size: 28px; letter-spacing: 6px;">CLOUDÉ</h1>
          <hr style="border: 1px solid #1a1a1a; margin: 30px 0;">
          <h2 style="color: #e8ddd3; font-weight: 300;">Thank you, ${userName || 'Valued Customer'}</h2>
          <p style="line-height: 1.8; color: #a89a8e;">
            Your feedback is precious to us. Every suggestion helps us craft a more
            luxurious experience for our community.
          </p>
          <p style="line-height: 1.8; color: #a89a8e;">
            Our team will review your message and respond if needed.
          </p>
          <hr style="border: 1px solid #1a1a1a; margin: 30px 0;">
          <p style="text-align: center; font-size: 11px; color: #5a5a5a;">
            © 2026 Cloudé Perfumes. Your voice shapes our art.
          </p>
        </div>
      `
    });
    console.log(`📧 Feedback thank-you sent to ${userEmail}`);
  } catch (error) {
    console.log(`⚠️ Suggestion email failed: ${error.message}`);
  }
};

module.exports = { sendWelcomeEmail, sendOrderEmail, sendSuggestionEmail };
