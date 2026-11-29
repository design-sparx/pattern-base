import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ControlCapability } from "@patternbase/core";

import { Controls } from "./controls";

const controls: ControlCapability[] = [
  {
    id: "web",
    label: "Web access",
    description: "Browse the web",
    enabled: true,
    status: "active",
  },
  { id: "code", label: "Code run", enabled: false, status: "disabled" },
  {
    id: "files",
    label: "Files",
    enabled: true,
    locked: true,
    status: "restricted",
  },
];

describe("Controls", () => {
  it("renders title, labels, descriptions, statuses and locked badge", () => {
    render(
      <Controls controls={controls} onToggleControl={vi.fn()} title="Powers" />,
    );
    expect(screen.getByText("Powers")).toBeInTheDocument();
    expect(screen.getByText("Browse the web")).toBeInTheDocument();
    expect(screen.getByText("active")).toBeInTheDocument();
    expect(screen.getByText("restricted")).toBeInTheDocument();
    expect(screen.getByText("Locked")).toBeInTheDocument();
  });

  it("hides statuses when showStatus is false", () => {
    render(
      <Controls
        controls={controls}
        onToggleControl={vi.fn()}
        showStatus={false}
      />,
    );
    expect(screen.queryByText("active")).not.toBeInTheDocument();
    expect(screen.queryByText("restricted")).not.toBeInTheDocument();
  });

  it("reflects enabled state on the switches", () => {
    render(<Controls controls={controls} onToggleControl={vi.fn()} />);
    const switches = screen.getAllByRole("switch");
    expect(switches).toHaveLength(3);
    expect(switches[0]).toBeChecked();
    expect(switches[1]).not.toBeChecked();
  });

  it("calls onToggleControl with the new value", async () => {
    const onToggle = vi.fn();
    render(<Controls controls={controls} onToggleControl={onToggle} />);
    const switches = screen.getAllByRole("switch");
    await userEvent.click(switches[0]!);
    await userEvent.click(switches[1]!);
    expect(onToggle).toHaveBeenNthCalledWith(1, "web", false);
    expect(onToggle).toHaveBeenNthCalledWith(2, "code", true);
  });

  it("disables locked controls and never toggles them", async () => {
    const onToggle = vi.fn();
    render(<Controls controls={controls} onToggleControl={onToggle} />);
    const locked = screen.getAllByRole("switch")[2]!;
    expect(locked).toBeDisabled();
    await userEvent.click(locked);
    expect(onToggle).not.toHaveBeenCalled();
  });

  it.each(["list", "cards"] as const)(
    "renders all controls in %s variant",
    (variant) => {
      render(
        <Controls
          controls={controls}
          onToggleControl={vi.fn()}
          variant={variant}
        />,
      );
      expect(screen.getByText("Web access")).toBeInTheDocument();
      expect(screen.getByText("Files")).toBeInTheDocument();
    },
  );

  it("renders with no controls", () => {
    render(<Controls controls={[]} onToggleControl={vi.fn()} />);
    expect(screen.queryByRole("switch")).not.toBeInTheDocument();
  });
});
