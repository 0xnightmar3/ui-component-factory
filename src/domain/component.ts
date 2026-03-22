import type { ThemeName, ThemeTokens } from "./theme";

export type Platform = "web" | "mobile";
export type ComponentType = "button" | "input" | "modal";

export interface ComponentContext {
    platform: Platform;
    theme: ThemeTokens;
    themeName: ThemeName;
};

export interface BaseComponentDefinition {
    id: string;
    theme: ThemeName;
    platform: Platform;
    type: ComponentType;
};

export interface ButtonDefinition extends BaseComponentDefinition {
    label: string;
    type: "button";
    disabled: boolean;
    styles: Record<string, unknown>;
    variant: "primary" | "secondary";
};

export interface InputDefinition extends BaseComponentDefinition {
    name: string;
    type: "input";
    value: string;
    placeholder: string;
    styles: Record<string, unknown>;
    inputType: "text" | "email" | "password";
};

export interface ModalDefinition extends BaseComponentDefinition {
    type: "modal";
    title: string;
    content: string;
    closable: boolean;
    styles: Record<string, unknown>;
};

export type ComponentDefinition = 
    | InputDefinition
    | ModalDefinition
    | ButtonDefinition;
