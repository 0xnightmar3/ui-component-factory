import { themes } from "../domain/theme";
import type { ComponentSchema } from "./componentSchema";
import type { ComponentRegistry } from "./componentRegistry";
import type { ComponentDefinition } from "../domain/component";

export class UIComponentFactoryService {
    constructor(private readonly registry: ComponentRegistry) {};

    createComponent(schema: ComponentSchema): ComponentDefinition {
        const theme = themes[schema.theme];

        if (!theme) throw new Error(`Unsupported theme ${theme}`);

        const factory = this.registry.get(schema.platform, schema.type);

        return factory.create(schema, {
            theme,
            themeName: schema.theme,
            platform: schema.platform,
        });
    };

    createComponents(schemas: ComponentSchema[]): ComponentDefinition[] {
        return schemas.map(schema => this.createComponent(schema));
    };
};
