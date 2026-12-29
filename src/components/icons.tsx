import type { SVGProps } from "react";

function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={22}
      height={22}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    />
  );
}

export const SearchIcon = () => (
  <Icon><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></Icon>
);
export const BagIcon = () => (
  <Icon><path d="M4.5 8h15l1 12.5h-17zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5" /></Icon>
);
export const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <Icon fill={filled ? "currentColor" : "none"}>
    <path d="M12 20S3.5 15 3.5 9A4.6 4.6 0 0 1 12 6.6 4.6 4.6 0 0 1 20.500 9C20.500 15 12 20 12 20z" />
  </Icon>
);
export const MenuIcon = () => <Icon><path d="M3 8h18M3 16h18" /></Icon>;
export const CloseIcon = () => <Icon><path d="m5 5 14 14M19 5 5 19" /></Icon>;
export const ArrowIcon = ({ back = false }: { back?: boolean }) => (
  <Icon style={back ? { rotate: "180deg" } : undefined}><path d="M3 12h18m-6-6 6 6-6 6" /></Icon>
);
