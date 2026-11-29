import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { GalleryItem } from "@patternbase/core";

import { Gallery } from "./gallery";

const items: GalleryItem[] = [
  { id: "1", type: "image", src: "/a.png", alt: "Sunset", title: "First" },
  { id: "2", type: "text", content: "Some text body", title: "Second" },
  { id: "3", type: "card", title: "Third", selected: true },
];

describe("Gallery", () => {
  it("renders image, text and card items", () => {
    render(<Gallery items={items} />);
    expect(screen.getByRole("img", { name: "Sunset" })).toHaveAttribute(
      "src",
      "/a.png",
    );
    expect(screen.getByText("Some text body")).toBeInTheDocument();
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
    expect(screen.getByText("Third")).toBeInTheDocument();
  });

  it("falls back to the title as image alt text", () => {
    render(
      <Gallery
        items={[{ id: "1", type: "image", src: "/a.png", title: "Titled" }]}
      />,
    );
    expect(screen.getByRole("img", { name: "Titled" })).toBeInTheDocument();
  });

  it("marks selected items", () => {
    render(<Gallery items={items} />);
    expect(screen.getAllByText("Selected")).toHaveLength(1);
  });

  it("calls onSelect with the clicked item", async () => {
    const onSelect = vi.fn();
    render(<Gallery items={items} onSelect={onSelect} />);
    await userEvent.click(screen.getByText("Second"));
    expect(onSelect).toHaveBeenCalledWith(items[1]);
  });

  it("does not throw when clicking without onSelect", async () => {
    render(<Gallery items={items} />);
    await userEvent.click(screen.getByText("Second"));
    expect(screen.getByText("Second")).toBeInTheDocument();
  });

  it("shows the default empty message", () => {
    render(<Gallery items={[]} />);
    expect(screen.getByText("No items to display")).toBeInTheDocument();
  });

  it("shows a custom empty message", () => {
    render(<Gallery items={[]} emptyMessage="Nothing here" />);
    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });

  it("shows a load more button that fires onLoadMore", async () => {
    const onLoadMore = vi.fn();
    render(<Gallery items={items} onLoadMore={onLoadMore} />);
    await userEvent.click(screen.getByRole("button", { name: "Load more" }));
    expect(onLoadMore).toHaveBeenCalledTimes(1);
  });

  it("hides load more when there is no handler", () => {
    render(<Gallery items={items} />);
    expect(
      screen.queryByRole("button", { name: "Load more" }),
    ).not.toBeInTheDocument();
  });

  it("hides load more and the empty message while loading", () => {
    render(<Gallery items={[]} loading onLoadMore={vi.fn()} />);
    expect(screen.queryByText("No items to display")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Load more" }),
    ).not.toBeInTheDocument();
  });

  it.each([2, 3, 4] as const)(
    "renders all items with %s columns",
    (columns) => {
      render(<Gallery items={items} columns={columns} />);
      expect(screen.getByText("First")).toBeInTheDocument();
      expect(screen.getByText("Third")).toBeInTheDocument();
    },
  );
});
