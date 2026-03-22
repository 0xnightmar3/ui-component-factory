export type ThemeName = "light" | "dark";

export interface ThemeTokens {
    muted: string;
    border: string;
    primary: string;
    surface: string;
    background: string;
    foreground: string;
};

export const themes: Record<ThemeName, ThemeTokens> = {
    "light": {
        background: "#ffffff",
        foreground: "#111111",
        primary: "#256e3b",
        border: "#d1d5db",
        muted: "#6b7280",
        surface: "#f9fafb",
    },
    "dark": {
        background: "#111827",
        foreground: "#f9fafb",
        primary: "#60a5fa",
        border: "#374151",
        muted: "#9ca3af",
        surface: "#1f2937",
    },
};
