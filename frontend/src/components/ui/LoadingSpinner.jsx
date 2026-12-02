export function LoadingSpinner({ label = "Loading...", fullPage = false }) {
  return (
    <div
      className={`loading-block ${fullPage ? "loading-block-full" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className="spinner-ring" aria-hidden="true">
        <span />
        <span />
      </div>
      <p>{label}</p>
    </div>
  );
}
