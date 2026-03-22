import { ComponentRegistry } from "../application/componentRegistry";
import { UIComponentFactoryService } from "../application/componentFactoryService";
import { registerDefaultComponents } from "../infrastructure/registry/registerDefaultComponents";

export const buildComponentFactoryService = (): UIComponentFactoryService => {
    const registry = new ComponentRegistry();
    registerDefaultComponents(registry);

    return new UIComponentFactoryService(registry);
};
