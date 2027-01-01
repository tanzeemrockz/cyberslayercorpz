import type { CSSProperties, ElementType, MouseEvent, ReactNode } from "react";

interface PillNavItem {
  label: string;
  href?: string;
  ariaLabel?: string;
  icon?: ReactNode;
}

interface PillNavProps {
  logo?: ReactNode;
  logoAlt?: string;
  logoHref?: string;
  items?: PillNavItem[];
  activeHref?: string;
  defaultActiveIndex?: number;
  onItemClick?: (item: PillNavItem, index: number, event: MouseEvent) => void;
  linkComponent?: ElementType;
  theme?: "dark" | "light";
  layout?: "split" | "joined";
  size?: "sm" | "md" | "lg";
  surface?: "glass" | "solid" | "none";
  itemStyle?: "plain" | "pill";
  hoverEffect?: "fill" | "glide" | "none";
  indicator?: "dot" | "pill" | "none";
  highlightColor?: string;
  highlightTextColor?: string;
  barColor?: string;
  textColor?: string;
  bounce?: number;
  stretch?: number;
  intro?: boolean;
  collapse?: "auto" | "always" | "never";
  onMenuToggle?: (open: boolean) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export default function PillNav(props: PillNavProps): ReactNode;
