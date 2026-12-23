import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ConfirmDialog, type ConfirmDialogProps } from "..";

function setup(props: Partial<ConfirmDialogProps> = {}) {
  const spies = { onOpenChange: vi.fn(), onConfirm: vi.fn(), onCancel: vi.fn() };
  const Harness = () => {
    const [open, setOpen] = React.useState(true);
    return (
      <ConfirmDialog
        title="Remove Ana?"
        description="Ana will lose access."
        {...spies}
        {...props}
        open={open}
        onOpenChange={(next) => {
          spies.onOpenChange(next);
          setOpen(next);
        }}
      />
    );
  };
  render(<Harness />);
  return spies;
}

const dialog = () => screen.queryByRole("alertdialog");

describe("ConfirmDialog", () => {
  it("is an alert dialog named by its title and described by its text", () => {
    setup();
    expect(dialog()).toHaveAccessibleName("Remove Ana?");
    expect(dialog()).toHaveAccessibleDescription("Ana will lose access.");
  });

  it("shows nothing while closed", () => {
    render(
      <ConfirmDialog
        open={false}
        onOpenChange={vi.fn()}
        onConfirm={vi.fn()}
        title="Remove?"
        description="Gone for good."
      />
    );
    expect(dialog()).not.toBeInTheDocument();
  });

  it("starts on Cancel, the safe choice", () => {
    setup();
    expect(screen.getByRole("button", { name: "Cancel" })).toHaveFocus();
  });

  it("confirms once and closes once", async () => {
    const spies = setup({ confirmLabel: "Remove" });
    await userEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(spies.onConfirm).toHaveBeenCalledTimes(1);
    expect(spies.onCancel).not.toHaveBeenCalled();
    expect(spies.onOpenChange.mock.calls).toEqual([[false]]);
    expect(dialog()).not.toBeInTheDocument();
  });

  it("cancels once and closes once", async () => {
    const spies = setup({ cancelLabel: "Keep" });
    await userEvent.click(screen.getByRole("button", { name: "Keep" }));
    expect(spies.onCancel).toHaveBeenCalledTimes(1);
    expect(spies.onConfirm).not.toHaveBeenCalled();
    expect(spies.onOpenChange.mock.calls).toEqual([[false]]);
  });

  it("treats Escape as cancelling", async () => {
    const spies = setup();
    await userEvent.keyboard("{Escape}");
    expect(spies.onCancel).toHaveBeenCalledTimes(1);
    expect(spies.onConfirm).not.toHaveBeenCalled();
    expect(spies.onOpenChange.mock.calls).toEqual([[false]]);
    expect(dialog()).not.toBeInTheDocument();
  });

  it("does not need an onCancel", async () => {
    setup({ onCancel: undefined });
    await userEvent.keyboard("{Escape}");
    expect(dialog()).not.toBeInTheDocument();
  });

  it("is red for deleting and amber for warnings", () => {
    const { unmount } = render(<ConfirmHarness variant="destructive" />);
    expect(screen.getByRole("button", { name: "Confirm" })).toHaveClass("bg-danger");
    unmount();
    render(<ConfirmHarness variant="warning" />);
    expect(screen.getByRole("button", { name: "Confirm" })).toHaveClass("bg-warning");
  });
});

function ConfirmHarness({ variant }: Pick<ConfirmDialogProps, "variant">) {
  return (
    <ConfirmDialog
      open
      onOpenChange={() => {}}
      onConfirm={() => {}}
      title="Sure?"
      description="Think about it."
      variant={variant}
    />
  );
}
