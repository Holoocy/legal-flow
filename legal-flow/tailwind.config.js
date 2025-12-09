const defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  mode: "jit",
  important: "#app",
  darkMode: ["class"],
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        dmSans: ['"DM Sans"', ...defaultTheme.fontFamily.sans],
        dmSerifDisplay: ['"DM Serif Display"', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        "primary-green": "#23534D",
        "primary-red": "#CF063E",
        "light-green": "#D8F3F2",
        lightBorder: "#B6E2DD",
        grey1: "#252528",
        grey2: "#ABABBA",
        grey3: "#E3E3E8",
        gray4: "#393939",
        gray5: "#CFCFCF",
        gray7: "#F0F0F0",
        gray08: "#A2A1A5",
        blackO1: "#08120C",
        N200: "#706E73",
        light2: "#81818F",
        lightGreen: "#E5FAF7",
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        textDark: "#25252E",
        blackO1: "#08120C",
        goldBorder: "#DEC6ABC9",

        ring: "hsl(var(--ring))",
        lightBg: "#E9FCFA",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      screens: {
        "3xl": "1800px",
        "4xl": "2000px",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"), // Add this line
  ],
};
