export default function LoadingScreen({ label = "Loading" }) {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-parchment/50">
        {label}…
      </p>
    </div>
  );
}
