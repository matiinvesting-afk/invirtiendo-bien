interface LogoProps { size?: "sm" | "md" | "lg"; }
export function Logo({ size = "md" }: LogoProps) {
  const sizes = { sm: 40, md: 48, lg: 60 };
  const px = sizes[size];
  return (
    <img src="/logoib.png" alt="Invirtiendo Bien"
      style={{ width: px, height: px, objectFit: "cover", display: "block", flexShrink: 0 }} />
  );
}
