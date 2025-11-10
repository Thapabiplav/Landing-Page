export function Button({ className = "", variant = "default", size = "default", children, ...props }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all duration-300";
  
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    hero: "bg-gradient-gold text-primary-foreground font-bold shadow-gold hover:shadow-glow hover:scale-105",
    glow: "bg-primary text-primary-foreground font-semibold animate-glow-pulse hover:scale-105",
  };

  const sizes = {
    default: "h-10 px-4 text-sm",
    lg: "h-11 px-8",
    xl: "h-14 px-10 text-lg",
  };

  return (
    <button
      className={`${base} ${variants[variant] || ""} ${sizes[size] || ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
