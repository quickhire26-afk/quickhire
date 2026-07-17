"use client";

interface Props {
  next: string;
  disabled?: boolean;
  onError: (msg: string) => void;
  onStart?: () => void;
}

export default function TelegramLoginButton({ next, disabled, onError, onStart }: Props) {
  const handleClick = () => {
    if (disabled) return;
    try {
      if (onStart) onStart();
      window.location.href = `https://t.me/QuickHireOfficialBot?start=${encodeURIComponent(next)}`;
    } catch {
      onError("Could not open Telegram.");
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all disabled:opacity-50 bg-white"
    >
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="#229ED9">
        <path d="M11.944 0A12 12 0 1 0 24 12 12.013 12.013 0 0 0 11.944 0zm5.228 8.165l-1.58 7.447c-.12.553-.448.687-.91.428l-2.52-1.859-1.216 1.171c-.135.135-.246.246-.505.246l.18-2.61 4.74-4.28c.205-.184-.044-.286-.316-.102l-5.86 3.69-2.528-.79c-1.01-.316-1.036-1.011.21-1.493l9.886-3.806c.458-.168.857.113.71.86z"/>
      </svg>
      <span className="text-gray-700 font-medium">Telegram</span>
    </button>
  );
}
