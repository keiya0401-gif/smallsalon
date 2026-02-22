@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

:root {
  /* Updated to warm, soft beige tones matching Citrine's aesthetic */
  --background: oklch(0.99 0.005 85);
  --foreground: oklch(0.35 0.01 75);
  --card: oklch(0.985 0.008 85);
  --card-foreground: oklch(0.35 0.01 75);
  --popover: oklch(0.99 0.005 85);
  --popover-foreground: oklch(0.35 0.01 75);
  --primary: oklch(0.55 0.04 120);
  --primary-foreground: oklch(0.99 0.005 85);
  --secondary: oklch(0.92 0.015 85);
  --secondary-foreground: oklch(0.35 0.01 75);
  --muted: oklch(0.95 0.01 85);
  --muted-foreground: oklch(0.55 0.015 75);
  --accent: oklch(0.88 0.025 120);
  --accent-foreground: oklch(0.35 0.01 75);
  --destructive: oklch(0.577 0.245 27.325);
  --destructive-foreground: oklch(0.99 0.005 85);
  --border: oklch(0.9 0.012 85);
  --input: oklch(0.9 0.012 85);
  --ring: oklch(0.65 0.03 120);
  --chart-1: oklch(0.65 0.08 120);
  --chart-2: oklch(0.7 0.06 85);
  --chart-3: oklch(0.6 0.05 150);
  --chart-4: oklch(0.75 0.07 100);
  --chart-5: oklch(0.68 0.06 140);
  --radius: 0.5rem;
  --sidebar: oklch(0.985 0.008 85);
  --sidebar-foreground: oklch(0.35 0.01 75);
  --sidebar-primary: oklch(0.55 0.04 120);
  --sidebar-primary-foreground: oklch(0.99 0.005 85);
  --sidebar-accent: oklch(0.92 0.015 85);
  --sidebar-accent-foreground: oklch(0.35 0.01 75);
  --sidebar-border: oklch(0.9 0.012 85);
  --sidebar-ring: oklch(0.65 0.03 120);
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  --card: oklch(0.145 0 0);
  --card-foreground: oklch(0.985 0 0);
  --popover: oklch(0.145 0 0);
  --popover-foreground: oklch(0.985 0 0);
  --primary: oklch(0.985 0 0);
  --primary-foreground: oklch(0.205 0 0);
  --secondary: oklch(0.269 0 0);
  --secondary-foreground: oklch(0.985 0 0);
  --muted: oklch(0.269 0 0);
  --muted-foreground: oklch(0.708 0 0);
  --accent: oklch(0.269 0 0);
  --accent-foreground: oklch(0.985 0 0);
  --destructive: oklch(0.396 0.141 25.723);
  --destructive-foreground: oklch(0.637 0.237 25.331);
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
  --chart-1: oklch(0.488 0.243 264.376);
  --chart-2: oklch(0.696 0.17 162.48);
  --chart-3: oklch(0.769 0.188 70.08);
  --chart-4: oklch(0.627 0.265 303.9);
  --chart-5: oklch(0.645 0.246 16.439);
  --sidebar: oklch(0.205 0 0);
  --sidebar-foreground: oklch(0.985 0 0);
  --sidebar-primary: oklch(0.488 0.243 264.376);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.269 0 0);
  --sidebar-accent-foreground: oklch(0.985 0 0);
  --sidebar-border: oklch(0.269 0 0);
  --sidebar-ring: oklch(0.439 0 0);
}

@theme inline {
  /* Updated to Yu Mincho (游明朝) system font with weight 400 */
  --font-sans: "Yu Mincho", "YuMincho", "游明朝", "Hiragino Mincho ProN", "Hiragino Mincho Pro", serif;
  --font-serif: "Yu Mincho", "YuMincho", "游明朝", "Hiragino Mincho ProN", "Hiragino Mincho Pro", serif;
  --font-noto-sans: var(--font-noto-sans), "Noto Sans JP", sans-serif;

  /* Warm beige and sage color palette inspired by Citrine */
  --color-sage-50: #f7f9f7;
  --color-sage-100: #eff3ef;
  --color-sage-200: #dce6dc;
  --color-sage-300: #c5d6c5;
  --color-sage-400: #a8bfa8;
  --color-sage-500: #8ba88b;
  --color-sage-600: #6d8a6d;
  --color-sage-700: #566d56;
  --color-sage-800: #425442;
  --color-sage-900: #334433;

  --color-beige-50: #fdfcfb;
  --color-beige-100: #faf8f5;
  --color-beige-200: #f5f1ea;
  --color-beige-300: #ede7dc;
  --color-beige-400: #e0d5c5;
  --color-beige-500: #d0c0ab;
  --color-beige-600: #b8a58d;
  --color-beige-700: #9a8670;
  --color-beige-800: #7a6a58;
  --color-beige-900: #5f5446;

  --color-warm-50: #fefdfb;
  --color-warm-100: #fdf9f3;
  --color-warm-200: #f9f1e6;
  --color-warm-300: #f3e8d3;
  --color-warm-400: #e6d3b7;
  --color-warm-500: #d4b896;
  --color-warm-600: #b8956f;
  --color-warm-700: #9c7a54;
  --color-warm-800: #7d6344;
  --color-warm-900: #654f37;

  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-chart-1: var(--chart-1);
  --color-chart-2: var(--chart-2);
  --color-chart-3: var(--chart-3);
  --color-chart-4: var(--chart-4);
  --color-chart-5: var(--chart-5);
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-sidebar: var(--sidebar);
  --color-sidebar-foreground: var(--sidebar-foreground);
  --color-sidebar-primary: var(--sidebar-primary);
  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);
  --color-sidebar-accent: var(--sidebar-accent);
  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);
  --color-sidebar-border: var(--sidebar-border);
  --color-sidebar-ring: var(--sidebar-ring);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground;
  }
}
