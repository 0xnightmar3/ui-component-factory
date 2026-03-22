import type { FC } from "react";

import "./App.scss";
import { buildComponentFactoryService } from "./compositionRoot";
import type { ComponentSchema } from "../application/componentSchema";
import { WebComponentRenderer } from "../presentation/react/WebComponentRenderer";

const factoryService = buildComponentFactoryService();

const schemas: ComponentSchema[] = [
    {
        id: "btn-submit",
        type: "button",
        platform: "web",
        theme: "light",
        label: "Submit",
        variant: "primary",
    },
    {
        id: "btn-cancel",
        type: "button",
        platform: "web",
        theme: "light",
        label: "Cancel",
        variant: "secondary",
    },
    // {
    //     id: "input-email",
    //     type: "input",
    //     platform: "web",
    //     theme: "light",
    //     name: "email",
    //     placeholder: "Enter your email",
    //     inputType: "email",
    // },
    // {
    //     id: "modal-delete",
    //     type: "modal",
    //     platform: "web",
    //     theme: "dark",
    //     title: "Delete item",
    //     content: "Are you sure you want to delete this item?",
    //     closable: true,
    // },
];

const components  = factoryService.createComponents(schemas);

const App: FC = () => {
    return (
        <div className="page">
            <div className="stack">
                <h1>UI component factory demo</h1>
                {components.map(component =>
                    <WebComponentRenderer key={component.id} component={component} />
                )}
            </div>
        </div>
    );
};

export default App;
