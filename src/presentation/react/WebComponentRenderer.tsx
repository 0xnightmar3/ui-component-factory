import type { ComponentDefinition } from "../../domain/component";

interface Props {
  component: ComponentDefinition;
}

function asCssProperties(styles: Record<string, unknown>): React.CSSProperties {
  return styles as React.CSSProperties;
}

export function WebComponentRenderer({ component }: Props) {
  if (component.platform !== "web") {
    return (
      <div data-testid="unsupported-platform">
        Unsupported platform for React web renderer: {component.platform}
      </div>
    );
  }

  switch (component.type) {
    case "button":
      return (
        <button
          data-testid={component.id}
          disabled={component.disabled}
          style={asCssProperties(component.styles)}
        >
          {component.label}
        </button>
      );

    case "input":
      return (
        <input
          data-testid={component.id}
          name={component.name}
          type={component.inputType}
          defaultValue={component.value}
          placeholder={component.placeholder}
          style={asCssProperties(component.styles)}
        />
      );

    case "modal":
      return (
        <div
          data-testid={component.id}
          role="dialog"
          aria-modal="true"
          style={asCssProperties(component.styles)}
        >
          <h2>{component.title}</h2>
          <p>{component.content}</p>
          {component.closable ? <button>Close</button> : null}
        </div>
      );

    default: {
      const exhaustiveCheck: never = component;
      throw new Error(`Unhandled component: ${JSON.stringify(exhaustiveCheck)}`);
    }
  }
}
