import { getIcon } from "@/lib/icon-map";

/**
 * Resolves an icon name to its lucide-react glyph and renders it directly.
 * This is a plain render helper (not a JSX-tagged component) so dynamic
 * icon lookups by string name never trip static-component analysis on
 * call sites — a small, careful iconMap helper as recommended for
 * string-driven icon rendering.
 */
export function renderIcon(name: string | undefined, className?: string) {
  const Icon = getIcon(name);
  return <Icon className={className} aria-hidden />;
}
