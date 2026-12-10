
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  CheckCircle2,
  PackageCheck,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Phone,
  ArrowLeft,
} from 'lucide-react';

function Success() {
  const { state } = useLocation();

  const order = state?.order || state;
  const whatsappUrl = state?.whatsappUrl;

  const [secondsLeft, setSecondsLeft] = useState(180);

  // Automatically redirect to WhatsApp after 3 minutes
  useEffect(() => {
    if (!whatsappUrl) return;

    if (secondsLeft <= 0) {
      window.location.assign(whatsappUrl);
      return;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((current) => Math.max(current - 1, 0));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [secondsLeft, whatsappUrl]);

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  // Fallback if someone opens or refreshes this page directly
  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F8F1] px-4">
        <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-lg">
          <PackageCheck size={55} className="mx-auto text-green-700 mb-4" />

          <h1 className="text-2xl font-black text-[#123D27]">
            Order Confirmation
          </h1>

          <p className="mt-3 text-gray-600">
            Your order details are not available on this page. If you have
            already submitted an order, please check your WhatsApp or contact
            our team.
          </p>

          <Link
            to="/berberine/"
            className="inline-flex items-center gap-2 mt-6 bg-[#123D27] text-white px-6 py-3 rounded-lg font-bold"
          >
            <ArrowLeft size={18} />
            Return to Berberine
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F8F1] px-4 py-10 sm:py-16">
      <div className="max-w-2xl mx-auto">

        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-5">
            <CheckCircle2 size={58} className="text-green-700" />
          </div>

          <p className="text-green-700 font-bold uppercase tracking-widest text-xs sm:text-sm">
            Order successfully submitted
          </p>

          <h1 className="text-3xl sm:text-4xl font-black text-[#123D27] mt-3">
            Thank You, {(order.customerName || order.fullName || 'Customer').split(' ')[0]}!
          </h1>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Your order has been received successfully. Our team has been
            notified and will follow up with you to confirm your order.
          </p>
        </div>

        {/* Main Confirmation Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-green-100 overflow-hidden">

          {/* Reference */}
          <div className="bg-[#123D27] text-white p-6 sm:p-8 text-center">
            <p className="text-green-200 text-xs font-bold uppercase tracking-widest">
              Your Order Reference
            </p>

            <h2 className="text-2xl sm:text-3xl font-black mt-2 tracking-wide">
              {order.orderReference || 'Pending'}
            </h2>

            <p className="text-green-100 text-xs mt-3">
              Keep this reference for your records.
            </p>
          </div>

          <div className="p-5 sm:p-8">

            {/* Order Summary */}
            <div>
              <div className="flex items-center gap-2 mb-5">
                <PackageCheck className="text-green-700" size={22} />
                <h3 className="font-black text-lg text-[#123D27]">
                  Order Summary
                </h3>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Product</span>
                  <span className="font-bold text-gray-800 text-right">
                    {order.productName}
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span className="text-gray-500">Package</span>
                  <span className="font-bold text-gray-800 text-right">
                    {order.packageName}
                  </span>
                </div>

                <div className="border-t border-dashed border-gray-200 pt-4 flex justify-between gap-4">
                  <span className="font-bold text-gray-700">
                    Total Order Amount
                  </span>

                  <span className="font-black text-xl text-green-700">
                    ₦{Number(order.price).toLocaleString('en-NG')}
                  </span>
                </div>
              </div>
            </div>

            {/* Customer Details */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <h3 className="font-black text-lg text-[#123D27] mb-5">
                Delivery Information
              </h3>

              <div className="space-y-4 text-sm">

                <div className="flex items-start gap-3">
                  <Phone size={18} className="text-green-700 shrink-0" />
                  <div>
                    <p className="text-gray-500">Phone Number</p>
                    <p className="font-bold text-gray-800">
                      {order.customerPhone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-green-700 shrink-0" />
                  <div>
                    <p className="text-gray-500">Delivery Address</p>
                    <p className="font-bold text-gray-800 leading-relaxed">
                      {order.address}, {order.city}, {order.state}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Confirmation Notice */}
            <div className="mt-8 rounded-xl bg-green-50 border border-green-200 p-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="text-green-700 shrink-0" size={23} />

                <div>
                  <h4 className="font-black text-green-900">
                    What's Next?
                  </h4>

                  <p className="text-sm text-green-800 mt-1 leading-relaxed">
                    Continue to WhatsApp to communicate with our team and
                    confirm your order and delivery arrangements.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Countdown */}
            {whatsappUrl ? (
              <div className="mt-8 text-center">

                <p className="text-gray-600 text-sm">
                  You will be redirected to WhatsApp automatically in:
                </p>

                <div className="text-4xl font-black text-[#123D27] mt-3 tracking-widest">
                  {minutes}:{seconds}
                </div>

                <button
                  type="button"
                  onClick={() => window.location.assign(whatsappUrl)}
                  className="w-full mt-6 flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1DA851] text-white font-black py-4 px-5 rounded-xl shadow-lg transition"
                >
                  <MessageCircle size={23} />
                  CONTINUE TO WHATSAPP NOW
                </button>

                <p className="text-xs text-gray-500 mt-3">
                  Click the button above if you don't want to wait.
                </p>
              </div>
            ) : (
              <p className="mt-6 text-sm text-amber-700 bg-amber-50 p-4 rounded-lg">
                Your order was submitted, but the WhatsApp link is unavailable.
                Please contact our team to confirm your order.
              </p>
            )}

          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-7">
          Thank you for choosing us. We appreciate your order.
        </p>

        <div className="text-center mt-5">
          <Link
            to="/berberine/"
            className="text-green-800 font-bold text-sm hover:underline"
          >
            Return to product page
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Success;
