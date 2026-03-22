import type { ButtonSchema } from "../../application/componentSchema";
import type { UIComponentFactory } from "../../application/componentRegistry";
import type { ButtonDefinition, ComponentContext } from "../../domain/component";

export class WebButtonFactory implements UIComponentFactory<ButtonSchema, ButtonDefinition> {
    readonly supportedType = "button" as const;
    readonly supportedPlatform = "web" as const;

    create(schema: ButtonSchema, context: ComponentContext): ButtonDefinition {
        const disabled = schema.disabled ?? false;
        const variant = schema.variant ?? "primary";

        return {
            id: schema.id,
            type: "button",
            platform: "web",
            theme: context.themeName,
            label: schema.label,
            variant,
            disabled,
            styles: {
                padding: "10px 16px",
                borderRadius: "8px",
                border: `1px solid ${context.theme.border}`,
                background:
                variant === "primary"
                    ? context.theme.primary
                    : context.theme.surface,
                color:
                variant === "primary"
                    ? context.theme.background
                    : context.theme.foreground,
                opacity: disabled ? 0.5 : 1,
            },
        };
    };
};
