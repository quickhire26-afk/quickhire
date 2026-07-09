"use client";

import { createClient } from "@/utils/supabase/client";
import { useState, useEffect } from "react";

declare global {
  interface Window {
    TelegramLoginWidget?: {
      dataOnauth: (user: any) => void;
    };
    onTelegramAuth?: (user: any) => void;
  }
}

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const supabase = createClient();

  useEffect(() => {
    window.onTelegramAuth = async (user) => {
      setLoading(true);
      setMessage("");
      const res = await fetch("/api/auth/telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (res.ok) {
        window.location.href = "/";
      } else {
        setMessage("Telegram login failed.");
      }
      setLoading(false);
    };

    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.async = true;
    script.onload = () => {
      if (window.TelegramLoginWidget) {
        window.TelegramLoginWidget.dataOnauth = (user) => window.onTelegramAuth?.(user);
      }
    };
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
      delete window.onTelegramAuth;
    };
  }, []);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setMessage(error.message);
    else window.location.href = "/";
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setMessage(error.message);
    setLoading(false);
  };

  const handleDiscordLogin = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setMessage(error.message);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-md space-y-6 bg-white p-8 rounded-xl shadow-md">
      <h1 className="text-2xl font-bold text-center">Sign In to QuickHire</h1>

      <form onSubmit={handleEmailLogin} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
        </div>
        {message && <p className="text-red-500 text-sm">{message}</p>}
        <button type="submit" disabled={loading}
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors">
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-300" /></div>
        <div className="relative flex justify-center text-sm"><span className="px-2 bg-white text-gray-500">or continue with</span></div>
      </div>

      <button onClick={handleGoogleLogin} disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-2 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors">
        <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="..." fill="#4285F4"/><path d="..." fill="#34A853"/><path d="..." fill="#FBBC05"/><path d="..." fill="#EA4335"/></svg>
        Google
      </button>

      <button onClick={handleDiscordLogin} disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-[#5865F2] text-white rounded-lg hover:bg-[#4752C4] disabled:opacity-50 transition-colors">
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="white"><path d="M20.317..."/></svg>
        Discord
      </button>

      <div id="telegram-login-wrapper" className="flex justify-center">
        <div
          className="telegram-login"
          data-onauth="onTelegramAuth(user)"
          data-telegram-login={process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME}
          data-size="large"
          data-radius="8"
          data-request-access="write"
        />
      </div>

      <p className="text-center text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <a href="/signup" className="text-blue-600 hover:underline">Sign up</a>
      </p>
    </div>
  );
}
