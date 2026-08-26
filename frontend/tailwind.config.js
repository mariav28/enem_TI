/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
        "on-tertiary-fixed": "#1c1c16",
        "secondary-fixed": "#ffdbcc",
        "surface-container": "#ffe9e5",
        "surface-container-high": "#ffe2dd",
        "on-error": "#ffffff",
        "inverse-surface": "#422a26",
        "inverse-primary": "#a1d494",
        "primary-fixed-dim": "#a1d494",
        "surface-container-low": "#fff0ee",
        "surface-tint": "#3b6934",
        "primary-container": "#2d5a27",
        "on-secondary-fixed": "#351000",
        "on-secondary-container": "#5f2200",
        "primary": "#154212",
        "error-container": "#ffdad6",
        "background": "#fff8f6",
        "on-primary-container": "#9dd090",
        "primary-fixed": "#bcf0ae",
        "surface-variant": "#ffdad4",
        "tertiary": "#3a3933",
        "tertiary-fixed-dim": "#c9c6bd",
        "on-primary-fixed-variant": "#23501e",
        "on-secondary-fixed-variant": "#7b2f00",
        "on-primary-fixed": "#002201",
        "on-secondary": "#ffffff",
        "surface": "#fff8f6",
        "on-surface-variant": "#42493e",
        "secondary-fixed-dim": "#ffb694",
        "outline-variant": "#c2c9bb",
        "surface-container-highest": "#ffdad4",
        "on-tertiary-fixed-variant": "#484740",
        "error": "#ba1a1a",
        "outline": "#72796e",
        "on-tertiary-container": "#c5c2b9",
        "on-primary": "#ffffff",
        "on-error-container": "#93000a",
        "surface-container-lowest": "#ffffff",
        "surface-bright": "#fff8f6",
        "tertiary-fixed": "#e5e2d9",
        "tertiary-container": "#515049",
        "on-background": "#2b1613",
        "secondary-container": "#ff7528",
        "secondary": "#a14000",
        "inverse-on-surface": "#ffedea",
        "on-surface": "#2b1613",
        "surface-dim": "#f8d1cb",
        "on-tertiary": "#ffffff"
      },
      "backgroundColor": {
        "surface": "#fff8f6",
        "background": "#ffffff",
        "surface-container": "#ffe9e5",
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "stack-md": "32px",
        "container-max": "1280px",
        "margin-mobile": "16px",
        "stack-sm": "12px",
        "gutter": "24px",
        "stack-lg": "64px",
        "unit": "8px"
      },
      "fontFamily": {
        "headline-md": ["Hanken Grotesk", "sans-serif"],
        "headline-sm": ["Hanken Grotesk", "sans-serif"],
        "body-md": ["Plus Jakarta Sans", "sans-serif"],
        "body-lg": ["Plus Jakarta Sans", "sans-serif"],
        "display-lg": ["Hanken Grotesk", "sans-serif"],
        "display-lg-mobile": ["Hanken Grotesk", "sans-serif"],
        "label-bold": ["Hanken Grotesk", "sans-serif"],
        "caption": ["Plus Jakarta Sans", "sans-serif"]
      },
      "fontSize": {
        "headline-md": ["32px", { "lineHeight": "1.2", "fontWeight": "700" }],
        "headline-sm": ["24px", { "lineHeight": "1.3", "fontWeight": "700" }],
        "body-md": ["16px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "body-lg": ["18px", { "lineHeight": "1.6", "fontWeight": "400" }],
        "display-lg": ["56px", { "lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "800" }],
        "display-lg-mobile": ["40px", { "lineHeight": "1.1", "fontWeight": "800" }],
        "label-bold": ["14px", { "lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "700" }],
        "caption": ["12px", { "lineHeight": "1.4", "fontWeight": "500" }]
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
