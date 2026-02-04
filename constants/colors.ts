/**
 * Centralized color configuration for the PharmaFind app
 * Use these colors throughout the application for consistency
 */

export const AppColors = {
  // Primary Colors - Blue theme
  primary: {
    DEFAULT: "#4A90E2",
    light: "#5BA3F5",
    dark: "#3A7BC8",
    50: "#E8F2FD",
    100: "#D1E5FB",
    200: "#A3CBF7",
    300: "#75B1F3",
    400: "#4A90E2",
    500: "#3A7BC8",
    600: "#2D5FA0",
    700: "#204578",
    800: "#132B50",
    900: "#0A1628",
  },

  // Background Colors - Dark Navy theme
  background: {
    primary: "#0F1729",
    secondary: "#1A2332",
    tertiary: "#252D3D",
    card: "#1E2736",
    overlay: "rgba(15, 23, 41, 0.95)",
  },

  // Accent Colors
  accent: {
    green: "#4ECDC4",
    teal: "#45B7AF",
    mint: "#5FD4CC",
    purple: "#9B59B6",
  },

  // Text Colors
  text: {
    primary: "#FFFFFF",
    secondary: "#B8C5D6",
    tertiary: "#8A96A8",
    muted: "#6B7785",
    disabled: "#4A5568",
  },

  // Status Colors
  status: {
    success: "#4ECDC4",
    warning: "#F39C12",
    error: "#E74C3C",
    info: "#4A90E2",
  },

  // Gradient Colors
  gradient: {
    blue: {
      from: "#4A90E2",
      to: "#5BA3F5",
    },
    green: {
      from: "#4ECDC4",
      to: "#45B7AF",
    },
  },

  // Border Colors
  border: {
    light: "rgba(255, 255, 255, 0.1)",
    medium: "rgba(255, 255, 255, 0.2)",
    dark: "rgba(0, 0, 0, 0.2)",
  },

  // Shadow Colors
  shadow: {
    light: "rgba(0, 0, 0, 0.1)",
    medium: "rgba(0, 0, 0, 0.2)",
    dark: "rgba(0, 0, 0, 0.4)",
  },
};

// Export individual color groups for convenience
export const {
  primary,
  background,
  accent,
  text,
  status,
  gradient,
  border,
  shadow,
} = AppColors;

export default AppColors;
