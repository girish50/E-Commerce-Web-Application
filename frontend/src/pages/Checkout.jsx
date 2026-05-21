import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Truck, ShieldCheck, ArrowRight, ArrowLeft, ShoppingBag } from 'lucide-react';

export const Checkout = () => {
  const {
    cart,
    cartSubtotal,
    placeOrder,
    setActivePage,
    addToast
  } = useApp();

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Summary

  // Form States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zip, setZip] = useState('');
  const [phone, setPhone] = useState('');

  // Payment states
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Promo Code
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  // Payment processing states
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState(0); // 0: Idle, 1: Connecting, 2: Verifying, 3: Authorizing, 4: Success

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-450 dark:text-zinc-500 flex items-center justify-center mx-auto mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">No items to check out</h3>
        <p className="text-slate-450 dark:text-zinc-450 text-sm max-w-sm mx-auto mb-6">
          Your shopping cart is currently empty. Add products before checking out.
        </p>
        <button
          onClick={() => setActivePage('shop')}
          className="px-5 py-2.5 rounded-xl bg-indigo-650 text-white font-bold text-xs hover:bg-indigo-700 transition-colors"
        >
          Shop Products
        </button>
      </div>
    );
  }

  // Fees
  const shippingFee = cartSubtotal >= 150 ? 0.00 : 15.00;
  const discountRate = discountApplied ? 0.10 : 0.00;
  const discountAmount = cartSubtotal * discountRate;
  const orderTotal = cartSubtotal + shippingFee - discountAmount;

  const handleNextStep = () => {
    if (step === 1) {
      if (!name || !email || !address || !city || !zip || !phone) {
        addToast('Please complete all shipping address fields.', 'error');
        return;
      }
      if (!email.includes('@')) {
        addToast('Please enter a valid email address.', 'error');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
        addToast('Please complete all dummy card payment details.', 'error');
        return;
      }
      if (cardNumber.replace(/\s/g, '').length < 16) {
        addToast('Card number must be 16 digits.', 'error');
        return;
      }
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'AURA10') {
      setDiscountApplied(true);
      addToast('AURA10 promo code applied! 10% discount subtracted.');
    } else {
      addToast('Invalid promo code.', 'error');
    }
  };

  const handlePlaceOrderSubmit = async () => {
    // Start payment processing simulation
    setIsProcessingPayment(true);
    setPaymentStep(1);

    // Timeout chain for simulated steps
    setTimeout(() => {
      setPaymentStep(2);
      
      setTimeout(() => {
        setPaymentStep(3);
        
        setTimeout(() => {
          setPaymentStep(4);
          
          setTimeout(async () => {
            const customerDetails = { name, email, address: `${address}, ${city}, ${zip}`, phone };
            const paymentMethod = 'Card (Mock)';
            
            // Place order in backend database
            const result = await placeOrder(customerDetails, paymentMethod);
            setIsProcessingPayment(false);
            setPaymentStep(0);
          }, 1200); // Success screen display duration
        }, 1000); // Authorizing duration
      }, 1000); // Verifying duration
    }, 1000); // Connecting duration
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      
      {/* Payment Processing Overlay */}
      {isProcessingPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl text-center space-y-6 relative overflow-hidden">
            
            {/* Background decorative glow */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Loading/Success visual container */}
            <div className="flex flex-col items-center justify-center h-32 relative">
              {paymentStep < 4 ? (
                <div className="relative">
                  {/* Rotating Gradient Spinner */}
                  <div className="w-20 h-20 rounded-full border-4 border-slate-100 dark:border-zinc-850 animate-spin border-t-indigo-600 dark:border-t-indigo-500"></div>
                  {/* Pulsing Lock Icon in the center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8 text-indigo-650 dark:text-indigo-400 animate-pulse" />
                  </div>
                </div>
              ) : (
                /* Success Checkmark Animation */
                <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950/30 border-4 border-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/20 scale-100 transition-transform duration-500">
                  <svg className="w-10 h-10 text-emerald-500 animate-fade-in" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
            </div>

            {/* Status Stepper / Text */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {paymentStep === 1 && "Connecting..."}
                {paymentStep === 2 && "Verifying Funds..."}
                {paymentStep === 3 && "Authorizing..."}
                {paymentStep === 4 && "Payment Approved!"}
              </h3>
              
              <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-xs mx-auto leading-normal">
                {paymentStep === 1 && "Establishing secure handshake with gateway..."}
                {paymentStep === 2 && "Confirming mock credit line availability..."}
                {paymentStep === 3 && "Processing 3D secure 2.0 authorization tokens..."}
                {paymentStep === 4 && "Transaction settled successfully. Finalizing order..."}
              </p>
            </div>

            {/* Stepper Dots Indicator */}
            <div className="flex justify-center items-center gap-2 pt-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    paymentStep >= s 
                      ? s === 4 
                        ? 'w-6 bg-emerald-500' 
                        : 'w-6 bg-indigo-600 dark:bg-indigo-500'
                      : 'w-2 bg-slate-200 dark:bg-zinc-800'
                  }`}
                />
              ))}
            </div>
            
            <div className="text-[10px] uppercase font-bold tracking-widest text-slate-400 dark:text-zinc-550">
              Secured by AURA Pay
            </div>
          </div>
        </div>
      )}

      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-8 tracking-tight">Checkout</h1>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Form Wizard */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Custom Step indicator */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                step === 1 ? 'bg-indigo-600 text-white' : 'bg-slate-105 dark:bg-zinc-800 text-slate-500'
              }`}>1</span>
              <span className={`text-xs font-semibold ${step === 1 ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Shipping</span>
            </div>
            <div className="h-px bg-slate-200 dark:bg-zinc-800 flex-1 mx-4" />
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                step === 2 ? 'bg-indigo-600 text-white' : 'bg-slate-105 dark:bg-zinc-800 text-slate-500'
              }`}>2</span>
              <span className={`text-xs font-semibold ${step === 2 ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Payment</span>
            </div>
            <div className="h-px bg-slate-200 dark:bg-zinc-800 flex-1 mx-4" />
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                step === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-105 dark:bg-zinc-800 text-slate-500'
              }`}>3</span>
              <span className={`text-xs font-semibold ${step === 3 ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>Summary</span>
            </div>
          </div>

          {/* Form Content */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
            
            {/* STEP 1: Shipping Form */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-4">
                  <Truck className="w-5 h-5 text-indigo-600" />
                  Shipping Information
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-name" className="text-xs font-bold text-slate-500 uppercase">Full Name</label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      placeholder="e.g. Girish Kumar"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-email" className="text-xs font-bold text-slate-500 uppercase">Email Address</label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      placeholder="e.g. girish@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="checkout-address" className="text-xs font-bold text-slate-500 uppercase">Street Address</label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    placeholder="e.g. 120 Luxury Boulevard Apt 4B"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-city" className="text-xs font-bold text-slate-500 uppercase">City</label>
                    <input
                      id="checkout-city"
                      type="text"
                      required
                      placeholder="e.g. San Francisco"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-zip" className="text-xs font-bold text-slate-500 uppercase">ZIP / Postal Code</label>
                    <input
                      id="checkout-zip"
                      type="text"
                      required
                      placeholder="e.g. 94103"
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1 space-y-1.5">
                    <label htmlFor="checkout-phone" className="text-xs font-bold text-slate-500 uppercase">Phone Number</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      placeholder="e.g. +1 555-0199"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Dummy Payment Form */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-2">
                  <CreditCard className="w-5 h-5 text-indigo-600" />
                  Mock Credit Card Payment
                </h2>
                <p className="text-xs text-slate-450 dark:text-zinc-500 mb-4 leading-normal">
                  This application is a local design demo. Do NOT enter real credit card numbers! Enter dummy inputs to pass form checks.
                </p>

                <div className="space-y-1.5">
                  <label htmlFor="checkout-cardname" className="text-xs font-bold text-slate-500 uppercase">Name on Card</label>
                  <input
                    id="checkout-cardname"
                    type="text"
                    required
                    placeholder="e.g. Girish Kumar"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="checkout-cardnumber" className="text-xs font-bold text-slate-500 uppercase">Card Number</label>
                  <input
                    id="checkout-cardnumber"
                    type="text"
                    required
                    placeholder="1234 5678 1234 5678"
                    maxLength="19"
                    value={cardNumber}
                    onChange={(e) => {
                      // Apply spaces formatting for card numbers
                      const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                      setCardNumber(val);
                    }}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-expiry" className="text-xs font-bold text-slate-500 uppercase">Expiry Date</label>
                    <input
                      id="checkout-expiry"
                      type="text"
                      required
                      placeholder="MM/YY"
                      maxLength="5"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 font-mono"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="checkout-cvv" className="text-xs font-bold text-slate-500 uppercase">CVV / CVC Code</label>
                    <input
                      id="checkout-cvv"
                      type="password"
                      required
                      placeholder="•••"
                      maxLength="4"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Order Review Summary */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-4">
                  <ShieldCheck className="w-5 h-5 text-indigo-650" />
                  Review Your Order
                </h2>
                
                <div className="divide-y divide-slate-100 dark:divide-zinc-850 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-4">
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-zinc-500 mb-1">Shipping Destination</h4>
                      <p className="text-xs font-semibold text-slate-750 dark:text-zinc-300 leading-normal">{name}</p>
                      <p className="text-xs text-slate-500 leading-normal">{address}</p>
                      <p className="text-xs text-slate-500 leading-normal">{city}, {zip}</p>
                      <p className="text-xs text-slate-500 leading-normal">Tel: {phone}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-zinc-500 mb-1">Billing Details</h4>
                      <p className="text-xs font-semibold text-slate-750 dark:text-zinc-300 leading-normal">Mock Card Payment</p>
                      <p className="text-xs text-slate-550 dark:text-zinc-450 leading-normal">Card Holder: {cardName}</p>
                      <p className="text-xs text-slate-550 dark:text-zinc-450 leading-normal">Card digits: •••• •••• •••• {cardNumber.slice(-4)}</p>
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <h4 className="text-xs font-bold uppercase text-slate-400 dark:text-zinc-500">Selected Products</h4>
                    {cart.map(item => (
                      <div key={item.productId} className="flex justify-between items-center text-xs py-1">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="font-semibold px-2 py-0.5 rounded bg-slate-105 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 shrink-0">
                            {item.quantity}x
                          </span>
                          <span className="font-bold text-slate-800 dark:text-zinc-200 truncate">{item.product.title}</span>
                        </div>
                        <span className="font-semibold text-slate-850 dark:text-zinc-200 shrink-0">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex justify-between gap-4 pt-6 border-t border-slate-100 dark:border-zinc-850">
              {step > 1 ? (
                <button
                  onClick={handlePrevStep}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-850 text-xs font-bold text-slate-600 dark:text-zinc-350 flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </button>
              ) : (
                <button
                  onClick={() => setActivePage('shop')}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-850 text-xs font-bold text-slate-600 dark:text-zinc-350 flex items-center gap-1 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Cancel
                </button>
              )}

              {step < 3 ? (
                <button
                  onClick={handleNextStep}
                  className="px-6 py-2.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-all duration-300 hover:scale-105 flex items-center gap-1"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handlePlaceOrderSubmit}
                  className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg transition-all duration-300 hover:scale-105 flex items-center gap-1.5 glow-indigo-dark"
                >
                  Place Mock Order
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Right Column: Order Totals & Summary Panel */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Order Summary</h3>
            
            {/* Price list */}
            <div className="divide-y divide-slate-100 dark:divide-zinc-850 space-y-3.5">
              <div className="space-y-2 text-xs text-slate-500 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-slate-900 dark:text-white">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  <span className="text-slate-900 dark:text-white">
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount (10% code)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-3 text-slate-900 dark:text-white">
                <span className="text-sm font-bold">Total Bill</span>
                <span className="text-lg font-black">${orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Promo code box */}
          <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm space-y-3 animate-fade-in">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Promo Code</h3>
            <form onSubmit={handlePromoSubmit} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter AURA10"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-105 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-indigo-650 text-white text-xs font-semibold transition-colors duration-300"
              >
                Apply
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};
