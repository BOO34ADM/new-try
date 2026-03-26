import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import type { Product } from "@/data/products";

interface CartItem extends Product {
  quantity: number;
}

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("sa9r-cart") || "[]");
    const customer = JSON.parse(localStorage.getItem("sa9r-customer") || "null");

    setCartItems(cart);

    // Pre-fill form if customer data exists
    if (customer) {
      setFormData(customer);
    }
  }, []);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(productId);
      return;
    }

    const updatedCart = cartItems.map((item) =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("sa9r-cart", JSON.stringify(updatedCart));
  };

  const removeItem = (productId: string) => {
    const updatedCart = cartItems.filter((item) => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem("sa9r-cart", JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitOrder = async () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Send order to backend API
      const response = await fetch("/api/send-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: formData.name,
          phone: formData.phone,
          address: formData.address,
          items: cartItems.map((item) => ({
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
          total,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send order");
      }

      const result = await response.json();

      // Clear cart and show success
      localStorage.setItem("sa9r-cart", JSON.stringify([]));
      setCartItems([]);
      setShowCheckout(false);
      setFormData({ name: "", phone: "", address: "" });

      alert(`Order submitted successfully!\nOrder ID: ${result.orderId}\n\nWe'll contact you shortly at ${formData.phone}`);
      navigate("/");
    } catch (error) {
      console.error("Error submitting order:", error);
      alert("Failed to submit order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0 && !showCheckout) {
    return (
      <div className="min-h-screen bg-white pt-20 flex items-center justify-center px-4">
        <div className="text-center space-y-4 md:space-y-6">
          <h1 className="text-2xl md:text-4xl font-bold">Your cart is empty</h1>
          <p className="text-gray-600 text-base md:text-lg">
            Start shopping to add items to your cart
          </p>
          <button
            onClick={() => navigate("/")}
            className="sa9r-button inline-block"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-black hover:text-sa9r-red transition-colors mb-6 md:mb-8"
        >
          <ArrowLeft size={20} />
          <span className="font-semibold text-sm md:text-base">Continue Shopping</span>
        </button>

        <h1 className="text-3xl md:text-5xl font-bold mb-8 md:mb-12">Your Cart</h1>

        {!showCheckout ? (
          <>
            {/* Cart Items */}
            <div className="space-y-4 md:space-y-6 mb-8 md:mb-12">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border border-black p-4 md:p-6"
                >
                  <img
                    src={item.frontImage}
                    alt={item.name}
                    className="w-20 h-20 md:w-24 md:h-24 object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{item.name}</h3>
                    <p className="text-gray-600 mb-3 md:mb-4 text-sm md:text-base">{item.price} MAD</p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-2 md:gap-4 border border-black w-fit">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="px-2 md:px-3 py-1 hover:bg-gray-100 transition-colors text-sm md:text-base"
                      >
                        −
                      </button>
                      <span className="px-3 md:px-4 py-1 font-bold min-w-[35px] md:min-w-[40px] text-center text-sm md:text-base">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-2 md:px-3 py-1 hover:bg-gray-100 transition-colors text-sm md:text-base"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <p className="text-xl md:text-2xl font-bold mb-2 md:mb-4">
                      {item.price * item.quantity} MAD
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-sa9r-red hover:bg-sa9r-red hover:text-white p-2 border border-sa9r-red transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t-2 border-black pt-6 md:pt-8 space-y-3 md:space-y-4 mb-8 md:mb-12">
              <div className="flex justify-between items-center text-base md:text-xl">
                <span>Subtotal:</span>
                <span className="font-bold">{total} MAD</span>
              </div>
              <div className="flex justify-between items-center text-base md:text-xl">
                <span>Shipping:</span>
                <span className="font-bold text-sm md:text-base">TBD at checkout</span>
              </div>
              <div className="flex justify-between items-center text-2xl md:text-3xl font-bold border-t border-black pt-4">
                <span>Total:</span>
                <span>{total} MAD</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => setShowCheckout(true)}
              className="w-full sa9r-button py-3 md:py-4 text-base md:text-lg"
            >
              Proceed to Checkout
            </button>
          </>
        ) : (
          <>
            {/* Checkout Form */}
            <div className="max-w-2xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8">Shipping & Delivery</h2>

              <div className="space-y-4 md:space-y-6 mb-8 md:mb-12">
                <div>
                  <label className="block font-bold mb-2 text-sm md:text-base">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full border border-black p-3 md:p-4 focus:outline-none focus:bg-gray-50 text-sm md:text-base"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-2 text-sm md:text-base">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full border border-black p-3 md:p-4 focus:outline-none focus:bg-gray-50 text-sm md:text-base"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-2 text-sm md:text-base">Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleFormChange}
                    className="w-full border border-black p-3 md:p-4 focus:outline-none focus:bg-gray-50 min-h-[100px] md:min-h-[120px] text-sm md:text-base"
                    placeholder="Street address, city, postal code"
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="border border-black p-4 md:p-6 mb-6 md:mb-8 bg-gray-50">
                <h3 className="font-bold text-base md:text-lg mb-3 md:mb-4">Order Summary</h3>
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between mb-2 text-sm md:text-base">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-bold">{item.price * item.quantity} MAD</span>
                  </div>
                ))}
                <div className="border-t border-black mt-3 md:mt-4 pt-3 md:pt-4 flex justify-between text-base md:text-lg font-bold">
                  <span>Total:</span>
                  <span>{total} MAD</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 md:space-y-4">
                <button
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                  className="w-full sa9r-button py-3 md:py-4 text-base md:text-lg disabled:opacity-50"
                >
                  {isSubmitting ? "Processing..." : "Validate Order"}
                </button>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-full border border-black text-black hover:bg-gray-100 py-3 md:py-4 text-base md:text-lg font-bold transition-colors"
                >
                  Back to Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
