"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { useAuth } from "~/lib/practice/auth-context";
import { useCart } from "~/lib/practice/cart-context";
import { getProduct } from "~/lib/practice/mock-data";
import { Field } from "~/components/practice/Field";

type Step = "shipping" | "payment" | "review" | "done";

interface ShippingForm {
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
}

interface PaymentForm {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

export default function CheckoutPage() {
  const { user, ready: authReady } = useAuth();
  const { lines, ready: cartReady, subtotal, clear } = useCart();
  const router = useRouter();

  const [step, setStep] = useState<Step>("shipping");
  const [orderNumber, setOrderNumber] = useState("");

  const [shipping, setShipping] = useState<ShippingForm>({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    phone: "",
  });
  const [shippingErrors, setShippingErrors] = useState<Partial<ShippingForm>>({});

  const [payment, setPayment] = useState<PaymentForm>({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });
  const [paymentErrors, setPaymentErrors] = useState<Partial<PaymentForm>>({});

  useEffect(() => {
    if (authReady && !user) {
      router.push("/practice/login?redirect=/practice/checkout");
    }
  }, [authReady, user, router]);

  useEffect(() => {
    if (cartReady && lines.length === 0 && step !== "done") {
      router.push("/practice/cart");
    }
  }, [cartReady, lines, step, router]);

  if (!authReady || !cartReady || !user) {
    return <p className="text-sm text-[var(--cream-muted)]">Loading…</p>;
  }

  function validateShipping(): boolean {
    const errors: Partial<ShippingForm> = {};
    if (!shipping.fullName.trim()) errors.fullName = "Full name is required.";
    if (!shipping.address.trim()) errors.address = "Address is required.";
    if (!shipping.city.trim()) errors.city = "City is required.";
    if (!/^[A-Za-z0-9 -]{3,10}$/.test(shipping.postalCode.trim())) {
      errors.postalCode = "Enter a valid postal code.";
    }
    if (!/^[0-9+()\- ]{7,15}$/.test(shipping.phone.trim())) {
      errors.phone = "Enter a valid phone number.";
    }
    setShippingErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function validatePayment(): boolean {
    const errors: Partial<PaymentForm> = {};
    const digits = payment.cardNumber.replace(/\D/g, "");

    if (!payment.cardName.trim()) errors.cardName = "Name on card is required.";
    if (digits.length !== 16) errors.cardNumber = "Card number must be 16 digits.";

    const expiryMatch = /^(\d{2})\/(\d{2})$/.exec(payment.expiry.trim());
    if (!expiryMatch) {
      errors.expiry = "Use MM/YY format.";
    } else {
      const month = Number(expiryMatch[1]);
      const year = Number(expiryMatch[2]) + 2000;
      const now = new Date();
      const expiryDate = new Date(year, month, 0);
      if (month < 1 || month > 12) {
        errors.expiry = "Enter a valid month.";
      } else if (expiryDate < now) {
        errors.expiry = "This card has expired.";
      }
    }

    if (!/^\d{3}$/.test(payment.cvc.trim())) errors.cvc = "CVC must be 3 digits.";

    setPaymentErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleShippingSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validateShipping()) setStep("payment");
  }

  function handlePaymentSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validatePayment()) setStep("review");
  }

  function handlePlaceOrder() {
    const num = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(num);
    clear();
    setStep("done");
  }

  const steps: Step[] = ["shipping", "payment", "review", "done"];
  const stepIndex = steps.indexOf(step);

  return (
    <div className="mx-auto max-w-lg">
      {step !== "done" && (
        <div className="mb-8 flex items-center gap-2">
          {["Shipping", "Payment", "Review"].map((label, i) => (
            <div key={label} className="flex flex-1 items-center gap-2">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                  i <= stepIndex
                    ? "practice-badge"
                    : "bg-[color-mix(in_srgb,var(--bg-card)_60%,transparent)] text-[var(--cream-dim)]"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`text-xs font-medium ${
                  i <= stepIndex ? "text-[var(--cream)]" : "text-[var(--cream-dim)]"
                }`}
              >
                {label}
              </span>
              {i < 2 && <div className="h-px flex-1 bg-[var(--gray-line)]" />}
            </div>
          ))}
        </div>
      )}

      {step === "shipping" && (
        <form onSubmit={handleShippingSubmit} className="glass-panel flex flex-col gap-4 p-7">
          <h1 className="font-display text-xl font-semibold text-[var(--cream)]">Shipping details</h1>
          <Field
            label="Full name"
            name="fullName"
            value={shipping.fullName}
            onChange={(v) => setShipping((s) => ({ ...s, fullName: v }))}
            error={shippingErrors.fullName}
            autoComplete="name"
          />
          <Field
            label="Address"
            name="address"
            value={shipping.address}
            onChange={(v) => setShipping((s) => ({ ...s, address: v }))}
            error={shippingErrors.address}
            autoComplete="street-address"
          />
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="City"
              name="city"
              value={shipping.city}
              onChange={(v) => setShipping((s) => ({ ...s, city: v }))}
              error={shippingErrors.city}
              autoComplete="address-level2"
            />
            <Field
              label="Postal code"
              name="postalCode"
              value={shipping.postalCode}
              onChange={(v) => setShipping((s) => ({ ...s, postalCode: v }))}
              error={shippingErrors.postalCode}
              autoComplete="postal-code"
            />
          </div>
          <Field
            label="Phone"
            name="phone"
            type="tel"
            value={shipping.phone}
            onChange={(v) => setShipping((s) => ({ ...s, phone: v }))}
            error={shippingErrors.phone}
            autoComplete="tel"
          />
          <button type="submit" className="practice-btn practice-btn-primary mt-2 px-4 py-2.5 text-sm">
            Continue to Payment
          </button>
        </form>
      )}

      {step === "payment" && (
        <form onSubmit={handlePaymentSubmit} className="glass-panel flex flex-col gap-4 p-7">
          <h1 className="font-display text-xl font-semibold text-[var(--cream)]">Payment details</h1>
          <p className="-mt-2 text-xs text-[var(--cream-dim)]">
            Sandbox payment form — no real charge is made.
          </p>
          <Field
            label="Name on card"
            name="cardName"
            value={payment.cardName}
            onChange={(v) => setPayment((p) => ({ ...p, cardName: v }))}
            error={paymentErrors.cardName}
            autoComplete="cc-name"
          />
          <Field
            label="Card number"
            name="cardNumber"
            value={payment.cardNumber}
            onChange={(v) => setPayment((p) => ({ ...p, cardNumber: formatCardNumber(v) }))}
            error={paymentErrors.cardNumber}
            placeholder="0000 0000 0000 0000"
            autoComplete="cc-number"
          />
          <div className="grid grid-cols-2 gap-4">
            <Field
              label="Expiry (MM/YY)"
              name="expiry"
              value={payment.expiry}
              onChange={(v) => setPayment((p) => ({ ...p, expiry: v }))}
              error={paymentErrors.expiry}
              placeholder="MM/YY"
              autoComplete="cc-exp"
            />
            <Field
              label="CVC"
              name="cvc"
              value={payment.cvc}
              onChange={(v) => setPayment((p) => ({ ...p, cvc: v }))}
              error={paymentErrors.cvc}
              placeholder="123"
              autoComplete="cc-csc"
            />
          </div>
          <div className="mt-2 flex gap-2">
            <button type="button" onClick={() => setStep("shipping")} className="practice-btn practice-btn-ghost px-4 py-2.5 text-sm">
              Back
            </button>
            <button type="submit" className="practice-btn practice-btn-primary flex-1 px-4 py-2.5 text-sm">
              Review Order
            </button>
          </div>
        </form>
      )}

      {step === "review" && (
        <div className="flex flex-col gap-5">
          <h1 className="font-display text-xl font-semibold text-[var(--cream)]">Review your order</h1>

          <div className="glass-panel p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
              Items
            </p>
            <div className="mt-2 flex flex-col gap-1.5">
              {lines.map((line) => {
                const product = getProduct(line.productId);
                if (!product) return null;
                return (
                  <div key={line.productId} className="flex justify-between text-sm">
                    <span className="text-[var(--cream)]">
                      {product.name} × {line.qty}
                    </span>
                    <span className="text-[var(--cream-muted)]">
                      ${(product.price * line.qty).toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 flex justify-between border-t border-[var(--gray-line)] pt-3 text-sm font-semibold text-[var(--cream)]">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="glass-panel p-5 text-sm text-[var(--cream)]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
              Ship to
            </p>
            <p className="mt-1">{shipping.fullName}</p>
            <p>{shipping.address}</p>
            <p>
              {shipping.city}, {shipping.postalCode}
            </p>
            <p>{shipping.phone}</p>
          </div>

          <div className="glass-panel p-5 text-sm text-[var(--cream)]">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
              Payment
            </p>
            <p className="mt-1">Card ending in {payment.cardNumber.slice(-4)}</p>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setStep("payment")} className="practice-btn practice-btn-ghost px-4 py-2.5 text-sm">
              Back
            </button>
            <button onClick={handlePlaceOrder} className="practice-btn practice-btn-primary flex-1 px-4 py-2.5 text-sm">
              Place Order
            </button>
          </div>
        </div>
      )}

      {step === "done" && (
        <div className="glass-panel flex flex-col items-center gap-3 p-10 text-center">
          <CheckCircle2 className="h-10 w-10 text-[var(--qc-accent)]" strokeWidth={1.5} />
          <h1 className="font-display text-xl font-semibold text-[var(--cream)]">Order placed</h1>
          <p className="text-sm text-[var(--cream-muted)]">
            Confirmation number <span className="font-mono font-semibold text-[var(--cream)]">{orderNumber}</span>
          </p>
          <Link href="/practice" className="practice-btn practice-btn-primary mt-3 px-4 py-2 text-sm">
            Back to Shop
          </Link>
        </div>
      )}
    </div>
  );
}
