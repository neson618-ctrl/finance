@import 'tailwindcss';
@import 'tw-animate-css';

@custom-variant dark (&:is(.dark *));

:root {
  --background: oklch(0.06 0.005 280);
  --foreground: oklch(0.98 0 0);
  --card: oklch(0.11 0.008 280);
  --card-foreground: oklch(0.98 0 0);
  --popover: oklch(0.11 0.008 280);
  --popover-foreground: oklch(0.98 0 0);
  --primary: oklch(0.72 0.18 200);
  --primary-foreground: oklch(0.06 0 0);
  --secondary: oklch(0.16 0.008 280);
  --secondary-foreground: oklch(0.92 0 0);
  --muted: oklch(0.16 0.008 280);
  --muted-foreground: oklch(0.55 0 0);
  --accent: oklch(0.68 0.22 155);
  --accent-foreground: oklch(0.06 0 0);
  --destructive: oklch(0.58 0.22 25);
  --destructive-foreground: oklch(0.98 0 0);
  --border: oklch(0.20 0.012 280);
  --input: oklch(0.14 0.008 280);
  --ring: oklch(0.72 0.18 200);
  --chart-1: oklch(0.72 0.18 200);
  --chart-2: oklch(0.68 0.22 155);
  --chart-3: oklch(0.78 0.16 80);
  --chart-4: oklch(0.65 0.18 300);
  --chart-5: oklch(0.58 0.22 25);
  --radius: 1rem;
  --sidebar: oklch(0.08 0.006 280);
  --sidebar-foreground: oklch(0.98 0 0);
  --sidebar-primary: oklch(0.72 0.18 200);
  --sidebar-primary-foreground: oklch(0.06 0 0);
  --sidebar-accent: oklch(0.14 0.008 280);
  --sidebar-accent-foreground: oklch(0.98 0 0);
  --sidebar-border: oklch(0.18 0.01 280);
  --sidebar-ring: oklch(0.72 0.18 200);
  --success: oklch(0.68 0.22 155);
  --success-foreground: oklch(0.06 0 0);
  --warning: oklch(0.78 0.16 80);
  --warning-foreground: oklch(0.06 0 0);
}

.dark {
  --background: oklch(0.06 0.005 280);
  --foreground: oklch(0.98 0 0);
  --card: oklch(0.11 0.008 280);
  --card-foreground: oklch(0.98 0 0);
  --popover: oklch(0.11 0.008 280);
  --popover-foreground: oklch(0.98 0 0);
  --primary: oklch(0.72 0.18 200);
  --primary-foreground: oklch(0.06 0 0);
  --secondary: oklch(0.16 0.008 280);
  --secondary-foreground: oklch(0.92 0 0);
  --muted: oklch(0.16 0.008 280);
  --muted-foreground: oklch(0.55 0 0);
  --accent: oklch(0.68 0.22 155);
  --accent-foreground: oklch(0.06 0 0);
  --destructive: oklch(0.58 0.22 25);
  --destructive-foreground: oklch(0.98 0 0);
  --border: oklch(0.20 0.012 280);
  --input: oklch(0.14 0.008 280);
  --ring: oklch(0.72 0.18 200);
  --chart-1: oklch(0.72 0.18 200);
  --chart-2: oklch(0.68 0.22 155);
  --chart-3: oklch(0.78 0.16 80);
  --chart-4: oklch(0.65 0.18 300);
  --chart-5: oklch(0.58 0.22 25);
  --sidebar: oklch(0.08 0.006 280);
  --sidebar-foreground: oklch(0.98 0 0);
  --sidebar-primary: oklch(0.72 0.18 200);
  --sidebar-primary-foreground: oklch(0.06 0 0);
  --sidebar-accent: oklch(0.14 0.008 280);
  --sidebar-accent-foreground: oklch(0.98 0 0);
  --sidebar-border: oklch(0.18 0.01 280);
  --sidebar-ring: oklch(0.72 0.18 200);
  --success: oklch(0.68 0.22 155);
  --success-foreground: oklch(0.06 0 0);
  --warning: oklch(0.78 0.16 80);
  --warning-foreground: oklch(0.06 0 0);
}

@theme inline {
  --font-sans: 'Geist', 'Geist Fallback';
  --font-mono: 'Geist Mono', 'Geist Mono Fallback';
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
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
}

@layer base {
  * {
    @apply border-border outline-ring/50;
  }
  body {
    @apply bg-background text-foreground antialiased;
  }
}

@layer components {
  /* Premium Glass Card */
  .glass-card {
    @apply relative bg-card/70 backdrop-blur-2xl border border-border/40 rounded-2xl;
    box-shadow: 
      0 0 0 1px rgba(255, 255, 255, 0.03) inset,
      0 4px 24px -4px rgba(0, 0, 0, 0.4),
      0 8px 32px -8px rgba(0, 0, 0, 0.3);
  }
  
  .glass-card-hover {
    @apply glass-card transition-all duration-500 ease-out;
  }
  
  .glass-card-hover:hover {
    @apply border-border/60;
    box-shadow: 
      0 0 0 1px rgba(255, 255, 255, 0.06) inset,
      0 8px 40px -8px rgba(0, 0, 0, 0.5),
      0 16px 48px -16px rgba(0, 0, 0, 0.4);
    transform: translateY(-2px);
  }
  
  /* Gradient Text */
  .gradient-text {
    @apply bg-clip-text text-transparent;
    background-image: linear-gradient(135deg, oklch(0.72 0.18 200), oklch(0.68 0.22 155));
  }
  
  /* Glow Effects */
  .glow-primary {
    box-shadow: 
      0 0 20px oklch(0.72 0.18 200 / 0.2),
      0 0 40px oklch(0.72 0.18 200 / 0.1);
  }
  
  .glow-accent {
    box-shadow: 
      0 0 20px oklch(0.68 0.22 155 / 0.2),
      0 0 40px oklch(0.68 0.22 155 / 0.1);
  }
  
  /* Premium KPI Card */
  .kpi-card {
    @apply relative overflow-hidden glass-card p-6;
  }
  
  .kpi-card::before {
    content: '';
    @apply absolute inset-0 opacity-0 transition-opacity duration-500;
    background: linear-gradient(135deg, oklch(0.72 0.18 200 / 0.08), transparent 60%);
  }
  
  .kpi-card:hover::before {
    @apply opacity-100;
  }
  
  /* Animated Counter */
  @keyframes countUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .animate-count-up {
    animation: countUp 0.6s ease-out forwards;
  }
  
  /* Stagger Animation */
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.5s ease-out forwards;
  }
  
  /* Pulse Ring */
  @keyframes pulseRing {
    0% { transform: scale(1); opacity: 1; }
    100% { transform: scale(1.5); opacity: 0; }
  }
  
  .pulse-ring {
    @apply absolute inset-0 rounded-full;
    animation: pulseRing 2s ease-out infinite;
  }
  
  /* Shimmer Effect */
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  
  .shimmer {
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent);
    background-size: 200% 100%;
    animation: shimmer 2s infinite;
  }
  
  /* Number Display */
  .number-display {
    @apply font-mono text-3xl font-bold tracking-tight;
    font-feature-settings: 'tnum' 1;
  }
  
  /* Progress Bar Enhanced */
  .progress-premium {
    @apply relative h-2 rounded-full overflow-hidden;
    background: linear-gradient(90deg, oklch(0.14 0.008 280), oklch(0.18 0.01 280));
  }
  
  .progress-premium-fill {
    @apply h-full rounded-full transition-all duration-700 ease-out;
    background: linear-gradient(90deg, oklch(0.72 0.18 200), oklch(0.68 0.22 155));
    box-shadow: 0 0 12px oklch(0.72 0.18 200 / 0.4);
  }
  
  /* Credit Card Style Widget */
  .credit-card-widget {
    @apply relative overflow-hidden rounded-3xl p-6;
    background: linear-gradient(135deg, oklch(0.16 0.02 280), oklch(0.12 0.015 300));
    box-shadow: 
      0 0 0 1px rgba(255, 255, 255, 0.05) inset,
      0 20px 60px -20px rgba(0, 0, 0, 0.6);
  }
  
  .credit-card-widget::before {
    content: '';
    @apply absolute top-0 right-0 w-64 h-64 opacity-30;
    background: radial-gradient(circle, oklch(0.72 0.18 200 / 0.3), transparent 70%);
  }
  
  /* Stat Badge */
  .stat-badge {
    @apply inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium;
    background: linear-gradient(135deg, oklch(0.68 0.22 155 / 0.15), oklch(0.68 0.22 155 / 0.05));
    border: 1px solid oklch(0.68 0.22 155 / 0.2);
    color: oklch(0.68 0.22 155);
  }
  
  .stat-badge-negative {
    background: linear-gradient(135deg, oklch(0.58 0.22 25 / 0.15), oklch(0.58 0.22 25 / 0.05));
    border: 1px solid oklch(0.58 0.22 25 / 0.2);
    color: oklch(0.58 0.22 25);
  }
  
  /* Icon Container Premium */
  .icon-container {
    @apply flex items-center justify-center rounded-2xl;
    background: linear-gradient(135deg, oklch(0.72 0.18 200 / 0.12), oklch(0.68 0.22 155 / 0.08));
    border: 1px solid oklch(0.72 0.18 200 / 0.15);
  }
  
  /* Sidebar Premium */
  .sidebar-premium {
    @apply fixed left-0 top-0 z-40 h-screen;
    background: linear-gradient(180deg, oklch(0.08 0.006 280), oklch(0.06 0.004 280));
    border-right: 1px solid oklch(0.16 0.01 280);
  }
  
  /* Nav Item Active */
  .nav-item-active {
    @apply relative;
    background: linear-gradient(90deg, oklch(0.72 0.18 200 / 0.12), transparent);
    border-left: 2px solid oklch(0.72 0.18 200);
  }
  
  .nav-item-active::before {
    content: '';
    @apply absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full;
    background: oklch(0.72 0.18 200);
    box-shadow: 0 0 12px oklch(0.72 0.18 200 / 0.5);
  }
}
