import type { ThemeName } from "../domain/theme";
import type { ComponentType, Platform } from "../domain/component";

interface BaseSchema {
    id: string;
    theme: ThemeName;
    platform: Platform;
    type: ComponentType;
};

export interface ButtonSchema extends BaseSchema {
    label: string;
    type: "button";
    disabled?: boolean;
    variant: "primary" | "secondary";
};

export interface InputSchema extends BaseSchema {
    name: string;
    type: "input";
    value?: string;
    placeholder?: string;
    inputType?: "text" | "email" | "password";
}

export interface ModalSchema extends BaseSchema {
    type: "modal";
    title: string;
    content: string;
    closable?: boolean;
}

export type ComponentSchema =
    | ButtonSchema
    | InputSchema
    | ModalSchema;
