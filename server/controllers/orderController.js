
// Available products and their official package prices
const PRODUCTS = {
  berberine: {
    name: "Nature's Field Berberine 500mg",
    packages: {
      single: { name: '1 Bottle', price: 89000, quantity: 1 },
      double: { name: '2 Bottles', price: 170000, quantity: 2 },
      triple: { name: '3 Bottles', price: 260000, quantity: 3 },
      family: { name: '4 Bottles', price: 350000, quantity: 4 },
    },
  },

  'steering-lock': { 
    name: 'STEERING LOCK',
    packages: {
      single: { name: '1 Steering Lock', price: 30000, quantity: 1 },
      double: { name: '2 Steering Locks', price: 56000, quantity: 2 },
      triple: { name: '3 Steering Locks', price: 84000, quantity: 3 },
    },
  },

  perfectx: {
  name: 'PerfectX Joint and Bone Therapy Cream',
  packages: {
    single: { name: '1 Pack', price: 16500, quantity: 1 },
    double: { name: '2 Packs', price: 26000, quantity: 2 },
    triple: { name: '3 Packs', price: 38000, quantity: 3 },
    family: { name: '4 Packs', price: 49000, quantity: 4 },
  },
},

};

const createOrder = async (req, res) => {
  try {
    const {
      product,
      packageId,
      customerName,
      customerEmail,
      customerPhone,
      customerWhatsApp,
      address,
      state,
      city,
    } = req.body;

    // Validate required fields
    if (
      !product ||
      !packageId ||
      !customerName ||
      !customerPhone ||
      !customerWhatsApp ||
      !address ||
      !state ||
      !city
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all required order details.',
      });
    }

    // Validate product
    const selectedProduct = PRODUCTS[product];

    if (!selectedProduct) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product selected.',
      });
    }

    // Validate package
    const selectedPackage = selectedProduct.packages[packageId];

    if (!selectedPackage) {
      return res.status(400).json({
        success: false,
        message: 'Invalid package selected.',
      });
    }

    // Validate customer details
    const cleanName = String(customerName).trim();
    const cleanPhone = String(customerPhone).trim();
    const cleanWhatsApp = String(customerWhatsApp).trim();
    const cleanEmail = customerEmail
      ? String(customerEmail).trim()
      : '';

    if (
      cleanName.length < 2 ||
      cleanPhone.length < 7 ||
      cleanWhatsApp.length < 7
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid customer details.',
      });
    }

    if (
      cleanEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    // Generate order reference
    const orderReference = `ORD-${Date.now()}`;

    // Build trusted order details
    const order = {
      orderReference,
      customerName: cleanName,
      customerEmail: cleanEmail || 'Not provided',
      customerPhone: cleanPhone,
      customerWhatsApp: cleanWhatsApp,
      productName: selectedProduct.name,
      packageName: selectedPackage.name,
      quantity: selectedPackage.quantity,
      price: selectedPackage.price,
      address: String(address).trim(),
      state: String(state).trim(),
      city: String(city).trim(),
    };

    // Create WhatsApp message
    const whatsappNumber = process.env.OWNER_WHATSAPP;

    if (!whatsappNumber) {
      throw new Error('Owner WhatsApp number is not configured.');
    }

    const whatsappMessage = `
Hello, I just submitted an order.

Order Reference: ${orderReference}
Product: ${order.productName}
Package: ${order.packageName}
Total: ₦${order.price.toLocaleString('en-NG')}

My Name: ${order.customerName}
My Phone: ${order.customerPhone}
My WhatsApp: ${order.customerWhatsApp}
Delivery Address: ${order.address}, ${order.city}, ${order.state}
    `;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    return res.status(201).json({
      success: true,
      message: 'Your order has been received successfully.',
      orderReference,
      whatsappUrl,
    });

  } catch (error) {
    console.error('Order submission error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'We could not process your order. Please try again.',
    });
  }
};

module.exports = { createOrder };
