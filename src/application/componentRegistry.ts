import type { ComponentSchema } from "./componentSchema";
import type { ComponentContext, ComponentDefinition, ComponentType, Platform } from "../domain/component";

export interface UIComponentFactory<
    TSchema extends ComponentSchema = ComponentSchema,
    TComponent extends ComponentDefinition = ComponentDefinition,
> {
    readonly supportedPlatform: Platform;
    readonly supportedType: ComponentType;
    create(schema: TSchema, context: ComponentContext): TComponent;
};

export class ComponentRegistry {
    private readonly factories = new Map<string, UIComponentFactory>();

    private buildKey(platform: Platform, type: ComponentType): string {
        return `${platform}:${type}`;
    };

    register(factory: UIComponentFactory): void {
        const key = this.buildKey(factory.supportedPlatform, factory.supportedType);
        if (this.factories.has(key)) throw new Error(`Factory already registered for ${key}`);

        this.factories.set(key, factory);
    };

    get(platform: Platform, type: ComponentType): UIComponentFactory {
        const key = this.buildKey(platform, type);
        const factory = this.factories.get(key);

        if (!factory) throw new Error(`No factory registered for ${key}`);

        return factory;
    };
};
