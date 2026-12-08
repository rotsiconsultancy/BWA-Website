import localFont from "next/font/local";

// Display face for the brand-story pages (/our-story, /corporate-gifts);
// the rest of the site keeps Cormorant. Local file (variable weight, width and
// optical size), so builds never depend on Google Fonts.
export const storyDisplay = localFont({
  src: "../app/fonts/bricolage-grotesque-latin.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-story",
  fallback: ["system-ui", "Arial", "sans-serif"],
});
