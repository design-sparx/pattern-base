import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { MemoryEntry } from "@patternbase/core";

import { Memory } from "./memory";

const updatedAt = new Date("2024-03-05T10:00:00Z");

const memories: MemoryEntry[] = [
  { id: "1", label: "Name", value: "Ada", category: "Profile", updatedAt },
  { id: "2", label: "Plan", value: "Pro", locked: true },
];

describe("Memory", () => {
  it("renders the default title and entries", () => {
    render(
      <Memory
        memories={memories}
        onEditMemory={vi.fn()}
        onDeleteMemory={vi.fn()}
      />,
    );
    expect(screen.getByText("Memory")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Ada")).toBeInTheDocument();
    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("Pro")).toBeInTheDocument();
  });

  it("renders a custom title", () => {
    render(
      <Memory
        memories={memories}
        onEditMemory={vi.fn()}
        onDeleteMemory={vi.fn()}
        title="What I remember"
      />,
    );
    expect(screen.getByText("What I remember")).toBeInTheDocument();
  });

  it("calls onEditMemory with id and current value", async () => {
    const onEditMemory = vi.fn();
    render(
      <Memory
        memories={memories}
        onEditMemory={onEditMemory}
        onDeleteMemory={vi.fn()}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(onEditMemory).toHaveBeenCalledWith("1", "Ada");
  });

  it("calls onDeleteMemory with the id", async () => {
    const onDeleteMemory = vi.fn();
    render(
      <Memory
        memories={memories}
        onEditMemory={vi.fn()}
        onDeleteMemory={onDeleteMemory}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDeleteMemory).toHaveBeenCalledWith("1");
  });

  it("marks locked entries and offers no edit or delete for them", () => {
    render(
      <Memory
        memories={[memories[1]!]}
        onEditMemory={vi.fn()}
        onDeleteMemory={vi.fn()}
      />,
    );
    expect(screen.getByText("Locked")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Edit" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Delete" }),
    ).not.toBeInTheDocument();
  });

  it("shows timestamps only when enabled and available", () => {
    const { rerender } = render(
      <Memory
        memories={memories}
        onEditMemory={vi.fn()}
        onDeleteMemory={vi.fn()}
      />,
    );
    expect(
      screen.queryByText(updatedAt.toLocaleString()),
    ).not.toBeInTheDocument();
    rerender(
      <Memory
        memories={memories}
        onEditMemory={vi.fn()}
        onDeleteMemory={vi.fn()}
        showTimestamps
      />,
    );
    expect(screen.getByText(updatedAt.toLocaleString())).toBeInTheDocument();
  });

  it.each(["list", "cards"] as const)("renders in %s variant", (variant) => {
    render(
      <Memory
        memories={memories}
        onEditMemory={vi.fn()}
        onDeleteMemory={vi.fn()}
        variant={variant}
      />,
    );
    expect(screen.getByText("Ada")).toBeInTheDocument();
  });

  it("renders only the title for an empty list", () => {
    render(
      <Memory memories={[]} onEditMemory={vi.fn()} onDeleteMemory={vi.fn()} />,
    );
    expect(screen.getByText("Memory")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
