"use client";
import { useState } from "react";

export default function CookieConsent() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 text-white p-4 flex flex-col md:flex-row justify-between items-center gap-4 z-50">
      <p className="text-sm">We use cookies to enhance your experience. By continuing, you agree to our Privacy Policy.</p>
      <button onClick={() => setVisible(false)} className="bg-orange-500 px-4 py-2 rounded-full text-sm">Accept</button>
    </div>
  );
}