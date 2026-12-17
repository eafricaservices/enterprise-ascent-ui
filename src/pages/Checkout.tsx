import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Lock, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import PrivacyPolicyModal from "@/components/PrivacyPolicyModal";
import { loadPaystack } from "@/lib/paystack";
import { usePageMeta } from "@/hooks/usePageMeta";
import { trackEvent } from "@/lib/analytics";

interface CheckoutState {
  plan: string;
  amount: number;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

const validate = (data: FormData): FormErrors => {
  const errors: FormErrors = {};
  if (!data.firstName.trim()) errors.firstName = "First name is required.";
  if (!data.lastName.trim()) errors.lastName = "Last name is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!data.phone.trim()) errors.phone = "Phone number is required.";
  return errors;
};

const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const rawState = location.state as CheckoutState | null;
  const stored = sessionStorage.getItem("checkout_plan");
  const state: CheckoutState | null =
    rawState ?? (stored ? (JSON.parse(stored) as CheckoutState) : null);

  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [privacyError, setPrivacyError] = useState("");
  const [policyOpen, setPolicyOpen] = useState(false);
  usePageMeta({ title: "Checkout | E-Africa Services", path: "/checkout", noindex: true });

  useEffect(() => {
    if (!state?.plan) navigate("/#pricing");
  }, [state, navigate]);

  // Start downloading Paystack as soon as the checkout page opens, so it's ready by "Pay"
  useEffect(() => {
    loadPaystack().catch(() => {
      /* retried when the buyer clicks Pay */
    });
  }, []);

  if (!state?.plan) return null;

  const { plan, amount } = state;
  const fmt = (n: number) => `₦${n.toLocaleString("en-NG")}`;

  const set = (field: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      setErrors((err) => ({ ...err, [field]: undefined }));
    };

  const handlePayment = async () => {
    const errs = validate(form);
    let hasError = false;
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      hasError = true;
    }
    if (!privacyAccepted) {
      setPrivacyError("You must accept the Privacy Policy & Terms of Service to proceed.");
      hasError = true;
    } else {
      setPrivacyError("");
    }
    if (hasError) return;

    setLoading(true);

    let PaystackPop;
    try {
      PaystackPop = await loadPaystack();
    } catch {
      setLoading(false);
      alert("We couldn't load the payment system. Check your connection and try again.");
      return;
    }

    // Generate ref before insert so we can use it as the lookup key
    const ref = String(Math.floor(Math.random() * 1_000_000_000) + 1);

    // Save order to DB before opening Paystack
    const { error: dbError } = await supabase
      .from("starter_pack_orders")
      .insert({
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        plan_name: plan,
        amount_naira: amount,
        payment_reference: ref,
        payment_status: "pending",
      });

    if (dbError) {
      console.error("DB insert error:", dbError?.message, dbError?.details, dbError?.hint, dbError);
      setLoading(false);
      alert(`Order could not be saved: ${dbError.message}`);
      return;
    }

    // Pixel: buyer is entering payment
    trackEvent("InitiateCheckout", {
      value: amount,
      currency: "NGN",
      content_name: plan,
    });

    // Paystack fires onClose even after a successful payment (when the modal closes).
    // This flag prevents onClose from overriding the thank-you redirect.
    let paymentSucceeded = false;

    const handler = PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
      email: form.email.trim(),
      first_name: form.firstName.trim(),
      last_name: form.lastName.trim(),
      phone: form.phone.trim(),
      amount: amount * 100,
      currency: "NGN",
      ref,
      metadata: {
        custom_fields: [
          { display_name: "Plan", variable_name: "plan", value: plan },
          { display_name: "Name", variable_name: "name", value: `${form.firstName} ${form.lastName}` },
          { display_name: "Phone", variable_name: "phone", value: form.phone },
          { display_name: "Order Ref", variable_name: "order_ref", value: ref },
        ],
      },
      // Paystack requires plain (non-async) functions
      callback: (response: { reference: string }) => {
        paymentSucceeded = true;
        sessionStorage.removeItem("checkout_plan");
        const thankYouState = { plan, amount, reference: response.reference, firstName: form.firstName };
        sessionStorage.setItem("thankyou_state", JSON.stringify(thankYouState));
        supabase
          .from("starter_pack_orders")
          .update({ payment_reference: response.reference, payment_status: "completed" })
          .eq("payment_reference", ref);
        navigate("/thank-you", { state: thankYouState });
      },
      onClose: () => {
        if (paymentSucceeded) return;
        sessionStorage.removeItem("checkout_plan");
        supabase
          .from("starter_pack_orders")
          .update({ payment_status: "failed" })
          .eq("payment_reference", ref);
        setLoading(false);
        navigate("/payment-failed");
      },
    });

    handler.openIframe();
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-lg">
          <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
            <h1 className="font-heading text-2xl font-bold text-foreground mb-8">
              Checkout
            </h1>

            {/* Order summary — read-only */}
            <div className="rounded-xl border border-border overflow-hidden mb-8">
              <div className="flex justify-between items-center px-5 py-4 bg-muted/30">
                <span className="text-sm text-muted-foreground">Plan</span>
                <span className="font-semibold text-foreground text-sm text-right max-w-[220px]">
                  {plan}
                </span>
              </div>
              <div className="flex justify-between items-center px-5 py-4">
                <span className="text-sm text-muted-foreground">Amount</span>
                <span className="font-heading text-2xl font-bold text-primary">
                  {fmt(amount)}
                </span>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-5 mb-6">
              {/* First + Last name */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-1.5">
                    First Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="firstName"
                    placeholder="John"
                    value={form.firstName}
                    onChange={set("firstName")}
                    className={`text-base sm:text-sm ${errors.firstName ? "border-destructive" : ""}`}
                  />
                  {errors.firstName && (
                    <p className="mt-1 text-xs text-destructive">{errors.firstName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-1.5">
                    Last Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="lastName"
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={set("lastName")}
                    className={`text-base sm:text-sm ${errors.lastName ? "border-destructive" : ""}`}
                  />
                  {errors.lastName && (
                    <p className="mt-1 text-xs text-destructive">{errors.lastName}</p>
                  )}
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">
                  Email Address <span className="text-destructive">*</span>
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="yourname@email.com"
                  value={form.email}
                  onChange={set("email")}
                  className={`text-base sm:text-sm ${errors.email ? "border-destructive" : ""}`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-destructive">{errors.email}</p>
                )}
                <p className="mt-1 text-xs text-muted-foreground">
                  Your receipt and download link will be sent here.
                </p>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">
                  Phone Number <span className="text-destructive">*</span>
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+234 800 000 0000"
                  value={form.phone}
                  onChange={set("phone")}
                  className={`text-base sm:text-sm ${errors.phone ? "border-destructive" : ""}`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-destructive">{errors.phone}</p>
                )}
              </div>
            </div>

            {/* Security note */}
            <div className="flex items-start gap-3 rounded-xl bg-primary/5 border border-primary/20 p-4 mb-4">
              <Lock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Price below does not include tax. Payment is processed securely by Paystack.
              </p>
            </div>

            {/* Privacy Policy Consent */}
            <PrivacyPolicyModal open={policyOpen} onOpenChange={setPolicyOpen} />
            <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 mb-6">
              <Checkbox
                id="checkout-privacy"
                checked={privacyAccepted}
                onCheckedChange={(checked) => {
                  setPrivacyAccepted(checked === true);
                  if (checked) setPrivacyError("");
                }}
                className="mt-0.5"
              />
              <div>
                <label
                  htmlFor="checkout-privacy"
                  className="text-sm leading-relaxed text-muted-foreground cursor-pointer"
                >
                  I have read and agree to the{" "}
                  <button
                    type="button"
                    onClick={() => setPolicyOpen(true)}
                    className="font-medium text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                  >
                    Privacy Policy &amp; Terms of Service
                  </button>
                  . I consent to E-Africa Services collecting and processing my personal
                  information to complete this purchase.{" "}
                  <span className="text-destructive">*</span>
                </label>
                {privacyError && (
                  <p className="mt-1 text-xs text-destructive">{privacyError}</p>
                )}
              </div>
            </div>

            {/* CTA */}
            <Button
              variant="brand"
              size="lg"
              className="w-full"
              onClick={handlePayment}
              disabled={loading}
            >
              <ShieldCheck className="h-4 w-4" />
              {loading ? "Processing…" : `Confirm and Pay ${fmt(amount)}`}
            </Button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mt-4 w-full text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              ← Go back
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
