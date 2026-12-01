import { Suspense } from "react";
import "./practice.css";
import { AuthProvider } from "~/lib/practice/auth-context";
import { CartProvider } from "~/lib/practice/cart-context";
import { ThemeProvider } from "~/components/viewer/ThemeContext";
import { Navbar } from "~/components/practice/Navbar";

export const metadata = {
  title: "Northwood Goods — Course Demo Shop",
  description:
    "Mocked e-commerce practice app for the SQA course — login, registration, checkout.",
};

export default function PracticeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <div className="practice-shell font-sans">
            <div className="practice-glow" />
            <div className="relative z-10">
              <div className="px-6 pt-4">
                <Navbar />
              </div>
              <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
            </div>
          </div>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
    </Suspense>
  );
}
