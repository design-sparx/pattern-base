import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import type { AttachmentItem } from "@patternbase/core";

import { Attachments } from "./attachments";

const items: AttachmentItem[] = [
  { id: "1", name: "a.txt", type: "text/plain", size: 512, status: "complete" },
  {
    id: "2",
    name: "b.png",
    type: "image/png",
    size: 2048,
    previewUrl: "https://example.com/b.png",
  },
  {
    id: "3",
    name: "c.pdf",
    type: "application/pdf",
    size: 3 * 1024 * 1024,
    status: "uploading",
    progress: 40,
  },
  { id: "4", name: "d.zip", type: "application/zip", size: 1, status: "error" },
];

afterEach(() => {
  vi.restoreAllMocks();
});

describe("Attachments", () => {
  it("lists attachments with formatted sizes", () => {
    render(
      <Attachments attachments={items} onAdd={vi.fn()} onRemove={vi.fn()} />,
    );
    expect(screen.getByText("a.txt")).toBeInTheDocument();
    expect(screen.getByText("512 B")).toBeInTheDocument();
    expect(screen.getByText("2.0 KB")).toBeInTheDocument();
    expect(screen.getByText("3.0 MB")).toBeInTheDocument();
  });

  it("shows an error badge and upload progress", () => {
    render(
      <Attachments attachments={items} onAdd={vi.fn()} onRemove={vi.fn()} />,
    );
    expect(screen.getByText("Error")).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("shows previews only when showPreview is set", () => {
    const { rerender } = render(
      <Attachments attachments={items} onAdd={vi.fn()} onRemove={vi.fn()} />,
    );
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    rerender(
      <Attachments
        attachments={items}
        onAdd={vi.fn()}
        onRemove={vi.fn()}
        showPreview
      />,
    );
    expect(screen.getByRole("img", { name: "b.png" })).toHaveAttribute(
      "src",
      "https://example.com/b.png",
    );
  });

  it("calls onRemove with the attachment id", async () => {
    const onRemove = vi.fn();
    render(
      <Attachments attachments={items} onAdd={vi.fn()} onRemove={onRemove} />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Remove b.png" }));
    expect(onRemove).toHaveBeenCalledWith("2");
  });

  it("hides the upload button once maxFiles is reached", () => {
    const { rerender } = render(
      <Attachments
        attachments={items}
        onAdd={vi.fn()}
        onRemove={vi.fn()}
        maxFiles={5}
      />,
    );
    expect(screen.getByText(/click to upload/i)).toBeInTheDocument();
    rerender(
      <Attachments
        attachments={items}
        onAdd={vi.fn()}
        onRemove={vi.fn()}
        maxFiles={4}
      />,
    );
    expect(screen.queryByText(/click to upload/i)).not.toBeInTheDocument();
  });

  it("passes chosen files to onAdd", async () => {
    const onAdd = vi.fn();
    const file = new File(["hi"], "hi.txt", { type: "text/plain" });
    vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(function (
      this: HTMLInputElement,
    ) {
      expect(this.type).toBe("file");
      Object.defineProperty(this, "files", { value: [file] });
      this.onchange?.(new Event("change"));
    });
    render(<Attachments attachments={[]} onAdd={onAdd} onRemove={vi.fn()} />);
    await userEvent.click(
      screen.getByRole("button", { name: /click to upload/i }),
    );
    expect(onAdd).toHaveBeenCalledWith([file]);
  });

  it("does not call onAdd when no file is chosen", async () => {
    const onAdd = vi.fn();
    vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(function (
      this: HTMLInputElement,
    ) {
      this.onchange?.(new Event("change"));
    });
    render(<Attachments attachments={[]} onAdd={onAdd} onRemove={vi.fn()} />);
    await userEvent.click(
      screen.getByRole("button", { name: /click to upload/i }),
    );
    expect(onAdd).not.toHaveBeenCalled();
  });
});
