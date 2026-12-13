/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "background": "var(--background)",
        "muted": "var(--muted)",
        "surface": "var(--surface)",
        "foreground": "var(--foreground)",
        "secondary": "var(--secondary)",
        "muted-foreground": "var(--muted-foreground)",
        "accent": "var(--accent)",
        "accent-ink": "var(--accent-ink)",
        "accent-subtle": "var(--accent-subtle)",
        "action": "var(--action)",
        "action-hover": "var(--action-hover)",
        "on-action": "var(--on-action)",
        "border": "var(--border)",
        "border-strong": "var(--border-strong)",
        "focus": "var(--focus)",
        "success": "var(--success)",
        "warning": "var(--warning)",
        "destructive": "var(--destructive)",
      },
      boxShadow: { raised: "var(--shadow-raised)" },
      borderRadius: { card: "var(--radius-card)", control: "var(--radius-control)" },
    },
  },
  plugins: [],
}
