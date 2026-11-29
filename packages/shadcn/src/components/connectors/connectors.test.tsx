import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { ConnectorSource } from "@patternbase/core";

import { Connectors } from "./connectors";

const sources: ConnectorSource[] = [
  {
    id: "drive",
    name: "Drive",
    status: "connected",
    type: "file",
    description: "Team files",
    lastSyncedAt: new Date("2024-01-02T03:04:05Z"),
  },
  { id: "db", name: "Postgres", status: "disconnected" },
  { id: "api", name: "Billing API", status: "error" },
  { id: "kb", name: "Wiki", status: "syncing" },
];

function row(name: string) {
  return screen.getByText(name).closest("[data-slot='card']") as HTMLElement;
}

describe("Connectors", () => {
  it("renders title, names, statuses, types and descriptions", () => {
    render(
      <Connectors
        sources={sources}
        onConnect={vi.fn()}
        onDisconnect={vi.fn()}
        title="Sources"
      />,
    );
    expect(screen.getByText("Sources")).toBeInTheDocument();
    expect(screen.getByText("Drive")).toBeInTheDocument();
    expect(screen.getByText("file")).toBeInTheDocument();
    expect(screen.getByText("Team files")).toBeInTheDocument();
    expect(screen.getByText("connected")).toBeInTheDocument();
    expect(screen.getByText("syncing")).toBeInTheDocument();
    expect(screen.getByText(/Last synced:/)).toBeInTheDocument();
  });

  it("offers Connect for disconnected and error sources", async () => {
    const onConnect = vi.fn();
    render(
      <Connectors
        sources={sources}
        onConnect={onConnect}
        onDisconnect={vi.fn()}
      />,
    );
    await userEvent.click(
      within(row("Postgres")).getByRole("button", { name: "Connect" }),
    );
    await userEvent.click(
      within(row("Billing API")).getByRole("button", { name: "Connect" }),
    );
    expect(onConnect).toHaveBeenNthCalledWith(1, "db");
    expect(onConnect).toHaveBeenNthCalledWith(2, "api");
  });

  it("offers Disconnect for connected and syncing sources", async () => {
    const onDisconnect = vi.fn();
    render(
      <Connectors
        sources={sources}
        onConnect={vi.fn()}
        onDisconnect={onDisconnect}
      />,
    );
    await userEvent.click(
      within(row("Drive")).getByRole("button", { name: "Disconnect" }),
    );
    await userEvent.click(
      within(row("Wiki")).getByRole("button", { name: "Disconnect" }),
    );
    expect(onDisconnect).toHaveBeenNthCalledWith(1, "drive");
    expect(onDisconnect).toHaveBeenNthCalledWith(2, "kb");
  });

  it("shows Sync only for connected sources when onSync is given", async () => {
    const onSync = vi.fn();
    const { rerender } = render(
      <Connectors
        sources={sources}
        onConnect={vi.fn()}
        onDisconnect={vi.fn()}
      />,
    );
    expect(
      screen.queryByRole("button", { name: /sync/i }),
    ).not.toBeInTheDocument();

    rerender(
      <Connectors
        sources={sources}
        onConnect={vi.fn()}
        onDisconnect={vi.fn()}
        onSync={onSync}
      />,
    );
    const buttons = screen.getAllByRole("button", { name: /sync/i });
    expect(buttons).toHaveLength(1);
    await userEvent.click(buttons[0]!);
    expect(onSync).toHaveBeenCalledWith("drive");
  });

  it.each(["list", "cards"] as const)(
    "renders every source in %s variant",
    (variant) => {
      render(
        <Connectors
          sources={sources}
          onConnect={vi.fn()}
          onDisconnect={vi.fn()}
          variant={variant}
        />,
      );
      for (const s of sources) {
        expect(screen.getByText(s.name)).toBeInTheDocument();
      }
    },
  );

  it("renders with no sources", () => {
    render(
      <Connectors
        sources={[]}
        onConnect={vi.fn()}
        onDisconnect={vi.fn()}
        title="None"
      />,
    );
    expect(screen.getByText("None")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
