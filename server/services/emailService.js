
const nodemailer = require('nodemailer');

// Escape customer-provided values before inserting them into HTML
const escapeHtml = (value) => {
  return String(value ?? '').replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };

    return entities[character];
  });
};

// Configure Gmail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Send order notification to the business owner
const sendOrderNotification = async (order) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    throw new Error('Email credentials are not configured.');
  }

  if (!process.env.OWNER_EMAIL) {
    throw new Error('Owner email is not configured.');
  }

  const {
    orderReference,
    customerName,
    customerEmail,
    customerPhone,
    customerWhatsApp,
    productName,
    packageName,
    quantity,
    price,
    address,
    state,
    city,
  } = order;

  // Safely format customer-provided values for HTML
  const safe = {
    orderReference: escapeHtml(orderReference),
    customerName: escapeHtml(customerName),
    customerEmail: escapeHtml(customerEmail),
    customerPhone: escapeHtml(customerPhone),
    customerWhatsApp: escapeHtml(customerWhatsApp),
    productName: escapeHtml(productName),
    packageName: escapeHtml(packageName),
    quantity: escapeHtml(quantity),
    address: escapeHtml(address),
    state: escapeHtml(state),
    city: escapeHtml(city),
  };

  const mailOptions = {
    from: `"Product Orders" <${process.env.EMAIL_USER}>`,
    to: process.env.OWNER_EMAIL,

    ...(customerEmail && customerEmail !== 'Not provided'
      ? { replyTo: customerEmail }
      : {}),

    subject: `New Order - ${productName} (${orderReference})`,

    text: `
NEW CUSTOMER ORDER

Order Reference: ${orderReference}

CUSTOMER DETAILS
Name: ${customerName}
Email: ${customerEmail}
Phone: ${customerPhone}
WhatsApp: ${customerWhatsApp}

PRODUCT DETAILS
Product: ${productName}
Package: ${packageName}
Quantity: ${quantity}
Total: ₦${Number(price).toLocaleString('en-NG')}

DELIVERY ADDRESS
Address: ${address}
City: ${city}
State: ${state}

Please contact the customer to confirm the order.
    `,

    html: `
      <h2>New Customer Order</h2>
      <p><strong>Order Reference:</strong> ${safe.orderReference}</p>

      <h3>Customer Details</h3>
      <p><strong>Name:</strong> ${safe.customerName}</p>
      <p><strong>Email:</strong> ${safe.customerEmail}</p>
      <p><strong>Phone:</strong> ${safe.customerPhone}</p>
      <p><strong>WhatsApp:</strong> ${safe.customerWhatsApp}</p>

      <h3>Product Details</h3>
      <p><strong>Product:</strong> ${safe.productName}</p>
      <p><strong>Package:</strong> ${safe.packageName}</p>
      <p><strong>Quantity:</strong> ${safe.quantity}</p>
      <p><strong>Total:</strong> ₦${Number(price).toLocaleString('en-NG')}</p>

      <h3>Delivery Address</h3>
      <p><strong>Address:</strong> ${safe.address}</p>
      <p><strong>City:</strong> ${safe.city}</p>
      <p><strong>State:</strong> ${safe.state}</p>

      <p>Please contact the customer to confirm the order.</p>
    `,
  };

  return transporter.sendMail(mailOptions);
};

module.exports = { sendOrderNotification };
