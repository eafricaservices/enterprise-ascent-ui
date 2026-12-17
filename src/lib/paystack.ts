/**
 * Loads Paystack's inline checkout script only where it is needed (the checkout page),
 * instead of blocking every page load from index.html.
 */
const PAYSTACK_SRC = "https://js.paystack.co/v1/inline.js";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type PaystackPopType = any;

declare global {
  interface Window {
    PaystackPop?: PaystackPopType;
  }
}

let pending: Promise<PaystackPopType> | null = null;

export function loadPaystack(): Promise<PaystackPopType> {
  if (window.PaystackPop) return Promise.resolve(window.PaystackPop);
  if (pending) return pending;

  pending = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = PAYSTACK_SRC;
    script.async = true;
    script.onload = () => {
      if (window.PaystackPop) resolve(window.PaystackPop);
      else reject(new Error("Paystack loaded but PaystackPop is missing"));
    };
    script.onerror = () => reject(new Error("Could not load Paystack"));
    document.head.appendChild(script);
  }).catch((err) => {
    // Allow a later retry (e.g. after a network blip)
    pending = null;
    throw err;
  });

  return pending;
}
