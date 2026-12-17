export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh] flex flex-col items-center justify-center bg-white px-4"
    >
      <div className="w-9 h-9 border-2 border-[#DCE8F5] border-t-[#1E4E8C] rounded-full animate-spin mb-4" />
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4B5563]">
        Loading Content
      </p>
    </div>
  );
}
