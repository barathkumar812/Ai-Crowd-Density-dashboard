export function GlassPanel({
  children,
  className = "",
  padding = "default",
  hover = false,
}) {
  const paddingClass =
    padding === "none" ? "" : padding === "sm" ? "glass-panel-sm" : "glass-panel-md";

  return (
    <section
      className={`glass-panel ${paddingClass} ${hover ? "glass-panel-hover" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
