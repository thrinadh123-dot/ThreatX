interface LogoProps {
  /** Size variant: "sm" = 24px, "md" = 32px (default), "lg" = 40px */
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export function Logo({ size = "md", className = "" }: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="ThreatX logo"
      className={`${sizeMap[size]} object-contain shrink-0 ${className}`}
      draggable={false}
    />
  );
}
