import { WebButtonFactory } from "../factories/webButton.factory";
import type { ComponentRegistry } from "../../application/componentRegistry";

export const registerDefaultComponents = (registry: ComponentRegistry): void => {
    registry.register(new WebButtonFactory());
};
