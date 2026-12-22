import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionItem,
  Alert,
  AlertDescription,
  AlertTitle,
  AppBar,
  AuthDivider,
  AuthForm,
  AuthLayout,
  AuthPanel,
  Avatar,
  AvatarFallback,
  Badge,
  Breadcrumb,
  Button,
  ButtonGroup,
  ChatMessage,
  ChatThread,
  ChatTyping,
  Divider,
  FormFieldRow,
  Input,
  InputIcon,
  List,
  ListItem,
  Pagination,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarLink,
  SidebarSection,
  SidebarSectionTitle,
  SidebarSeparator,
  Spinner,
  TextLink,
  Typography,
} from "..";

describe("Alert", () => {
  it.each(["default", "success", "warning", "danger"] as const)("interrupts as %s", (variant) => {
    render(<Alert variant={variant}>Backup is late</Alert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Backup is late");
  });

  it("looks different for each kind", () => {
    const looks = (["default", "success", "warning", "danger"] as const).map((variant) => {
      const { container, unmount } = render(<Alert variant={variant} />);
      const { className } = container.firstElementChild!;
      unmount();
      return className;
    });
    expect(new Set(looks).size).toBe(4);
  });

  it("passes class names on to its parts", () => {
    render(
      <Alert>
        <AlertTitle className="my-title">Late</AlertTitle>
        <AlertDescription className="my-text">Since Monday</AlertDescription>
      </Alert>
    );
    expect(screen.getByText("Late")).toHaveClass("my-title");
    expect(screen.getByText("Since Monday")).toHaveClass("my-text");
  });
});

describe("Badge and Avatar", () => {
  it.each([
    [undefined, "bg-primary"],
    ["secondary", "bg-secondary"],
    ["success", "bg-success"],
    ["warning", "bg-warning"],
    ["danger", "bg-danger"],
    ["outline", "border-border"],
  ] as const)("Badge %s uses its own theme color", (variant, expected) => {
    render(<Badge variant={variant}>New</Badge>);
    expect(screen.getByText("New")).toHaveClass(expected);
  });

  it("Avatar sizes differ", () => {
    const sizes = (["sm", "md", "lg"] as const).map((size) => {
      const { container, unmount } = render(
        <Avatar size={size}>
          <AvatarFallback>AD</AvatarFallback>
        </Avatar>
      );
      const { className } = container.firstElementChild!;
      unmount();
      return className;
    });
    expect(new Set(sizes).size).toBe(3);
  });
});

describe("Typography", () => {
  it.each([
    ["display", "H1"],
    ["h1", "H1"],
    ["h2", "H2"],
    ["h3", "H3"],
    ["body", "P"],
    ["small", "P"],
    ["caption", "P"],
  ] as const)("%s is a %s", (variant, tag) => {
    render(<Typography variant={variant}>This Sunday</Typography>);
    expect(screen.getByText("This Sunday").tagName).toBe(tag);
    expect(screen.getByText("This Sunday")).toHaveClass(`text-${variant}`, "text-foreground");
  });

  it("can look like one thing and be another", () => {
    render(
      <Typography variant="h1" as="h3" tone="muted" className="my-class">
        This Sunday
      </Typography>
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveClass(
      "text-h1",
      "text-muted-foreground",
      "my-class"
    );
  });

  it("is body text by default", () => {
    render(<Typography tone="danger">Late</Typography>);
    expect(screen.getByText("Late").tagName).toBe("P");
    expect(screen.getByText("Late")).toHaveClass("text-body", "text-danger");
  });
});

describe("TextLink", () => {
  it("stays in this tab, and looks like a link", () => {
    render(<TextLink href="/give">Give</TextLink>);
    const link = screen.getByRole("link", { name: "Give" });
    expect(link).toHaveClass("text-link", "underline");
    expect(link).not.toHaveAttribute("target");
  });

  it("warns before opening a new tab, and does not hand over this one", () => {
    render(
      <TextLink href="https://example.com" external variant="subtle">
        Partner
      </TextLink>
    );
    const link = screen.getByRole("link", { name: /^Partner\s*\(opens in a new tab\)$/ });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer");
    expect(link).toHaveClass("text-foreground");
  });
});

describe("Divider", () => {
  it("is a rule, a labelled rule or an upright line", () => {
    const { container, rerender } = render(<Divider className="my-class" />);
    expect(screen.getByRole("separator").tagName).toBe("HR");
    expect(container.firstElementChild).toHaveClass("my-class");

    rerender(<Divider className="my-class">or</Divider>);
    expect(screen.getByText("or")).toHaveClass("before:flex-1", "after:flex-1", "my-class");

    rerender(<Divider orientation="vertical" className="my-class" />);
    expect(screen.getByRole("separator")).toHaveAttribute("aria-orientation", "vertical");
    expect(screen.getByRole("separator")).toHaveClass("my-class");
  });
});

describe("Spinner", () => {
  it("says what is loading", () => {
    const { rerender } = render(<Spinner />);
    expect(screen.getByRole("status", { name: "Loading…" })).toHaveClass("size-5");
    rerender(<Spinner label="Saving gift" size="xl" className="my-class" />);
    expect(screen.getByRole("status", { name: "Saving gift" })).toHaveClass("size-8", "my-class");
  });

  it.each([
    ["xs", "size-3"],
    ["sm", "size-4"],
    ["lg", "size-6"],
  ] as const)("has a size %s", (size, expected) => {
    render(<Spinner size={size} />);
    expect(screen.getByRole("status")).toHaveClass(expected);
  });
});

describe("ButtonGroup", () => {
  it.each([
    ["horizontal", "[&>*:first-child]:rounded-l-md"],
    ["vertical", "[&>*:first-child]:rounded-t-md"],
  ] as const)("joins its buttons when %s", (orientation, expected) => {
    render(
      <ButtonGroup aria-label="View" orientation={orientation} className="my-class">
        <Button>Day</Button>
        <Button>Week</Button>
      </ButtonGroup>
    );
    expect(screen.getByRole("group", { name: "View" })).toHaveClass(expected, "my-class");
  });
});

describe("AppBar", () => {
  it("leaves out what it is not given", () => {
    render(<AppBar brand="Congregation" />);
    const bar = screen.getByRole("banner");
    expect(bar).toHaveTextContent("Congregation");
    expect(bar.children).toHaveLength(2);
    expect(bar).not.toHaveClass("sticky");
    expect(bar).toHaveClass("bg-surface");
  });

  it("puts its parts in reading order and can stay in view", () => {
    render(
      <AppBar
        sticky
        variant="brand"
        className="my-class"
        leading={<button>Menu</button>}
        brand="Congregation"
        actions={<button>Add</button>}
      >
        Search
      </AppBar>
    );
    const bar = screen.getByRole("banner");
    expect(bar).toHaveTextContent("MenuCongregationSearchAdd");
    expect(bar).toHaveClass("sticky", "my-class");
    expect(bar.className).toContain("--st-sidebar-bg");
  });
});

describe("Accordion", () => {
  it("opens with a click, and starts open when asked", async () => {
    render(
      <Accordion variant="separated" className="my-class">
        <AccordionItem title="When?" defaultOpen className="my-item">
          Sundays
        </AccordionItem>
        <AccordionItem title="Where?">Main street</AccordionItem>
      </Accordion>
    );
    const [when, where] = screen.getAllByRole<HTMLDetailsElement>("group");
    expect(when!.parentElement).toHaveClass("space-y-3", "my-class");
    expect(when).toHaveClass("my-item");
    expect(when!.open).toBe(true);
    expect(where!.open).toBe(false);
    await userEvent.click(screen.getByText("Where?"));
    expect(where!.open).toBe(true);
    expect(when!.open).toBe(true);
  });
});

describe("Breadcrumb and Pagination", () => {
  it("Breadcrumb shows a step without a page as plain text", () => {
    render(
      <Breadcrumb
        className="my-class"
        separator="/"
        items={[{ label: "Home", href: "/" }, { label: "People" }, { label: "Ana", href: "/ana" }]}
      />
    );
    expect(screen.getByRole("navigation")).toHaveClass("my-class");
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(screen.getByText("People")).not.toHaveAttribute("aria-current");
    expect(screen.getAllByText("/")).toHaveLength(2);
  });

  const shown = () =>
    screen.getAllByRole("button", { name: /Go to page/ }).map((button) => button.textContent);

  it.each([
    [1, 1, ["1", "2", "10"]],
    [5, 1, ["1", "4", "5", "6", "10"]],
    [5, 2, ["1", "3", "4", "5", "6", "7", "10"]],
    [10, 0, ["1", "10"]],
  ])("Pagination on page %d with %d beside it", (currentPage, siblingCount, expected) => {
    render(
      <Pagination
        totalPages={10}
        currentPage={currentPage}
        siblingCount={siblingCount}
        onPageChange={() => {}}
      />
    );
    expect(shown()).toEqual(expected);
  });

  it("Pagination goes nowhere when there are no pages", () => {
    render(<Pagination totalPages={0} currentPage={1} onPageChange={() => {}} />);
    for (const button of screen.getAllByRole("button")) expect(button).toBeDisabled();
  });
});

describe("List", () => {
  it("draws lines and a border only when asked", () => {
    const { rerender } = render(<List data-testid="list" />);
    expect(screen.getByTestId("list")).not.toHaveClass("divide-y", "border");
    rerender(<List data-testid="list" divided bordered className="my-class" />);
    expect(screen.getByTestId("list")).toHaveClass("divide-y", "border", "my-class");
  });

  it("keeps what comes last out of the row's own button", async () => {
    const onClick = vi.fn();
    const onMore = vi.fn();
    render(
      <ListItem
        title="Ana"
        description="Kids"
        leading={<svg data-testid="leading" />}
        trailing={<button onClick={onMore}>More</button>}
        onClick={onClick}
        selected
        className="my-class"
      />
    );
    expect(screen.getByRole("listitem")).toHaveClass("bg-primary/10", "my-class");
    expect(screen.getByRole("button", { name: /Ana/ })).toContainElement(
      screen.getByTestId("leading")
    );
    await userEvent.click(screen.getByRole("button", { name: "More" }));
    expect(onMore).toHaveBeenCalledTimes(1);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("marks the link that is open", () => {
    render(<ListItem title="Ana" href="/ana" selected />);
    expect(screen.getByRole("link")).toHaveAttribute("aria-current", "true");
  });
});

describe("Sidebar", () => {
  it("passes class names on to its parts", () => {
    render(
      <Sidebar className="my-sidebar">
        <SidebarHeader className="my-header">Congregation</SidebarHeader>
        <SidebarContent className="my-content">
          <SidebarSection className="my-section">
            <SidebarSectionTitle className="my-title">People</SidebarSectionTitle>
          </SidebarSection>
          <SidebarSeparator className="my-line" />
        </SidebarContent>
        <SidebarFooter className="my-footer">Ana</SidebarFooter>
      </Sidebar>
    );
    expect(screen.getByRole("complementary")).toHaveClass("my-sidebar");
    expect(screen.getByText("Congregation")).toHaveClass("my-header");
    expect(screen.getByText("People")).toHaveClass("my-title");
    expect(screen.getByText("People").parentElement).toHaveClass("my-section");
    expect(screen.getByRole("separator")).toHaveClass("my-line");
    expect(screen.getByRole("separator").parentElement).toHaveClass("my-content");
    expect(screen.getByText("Ana")).toHaveClass("my-footer");
  });

  it("lets an app with its own routing handle the click", async () => {
    const onClick = vi.fn((event: React.MouseEvent) => event.preventDefault());
    render(
      <SidebarLink href="/members" onClick={onClick} className="my-class">
        Members
      </SidebarLink>
    );
    expect(screen.getByRole("link")).toHaveClass("my-class");
    await userEvent.click(screen.getByRole("link"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("sign-in screens", () => {
  it("fills the width when there is no side panel", () => {
    const { container, rerender } = render(<AuthLayout className="my-class">Form</AuthLayout>);
    expect(container.firstElementChild).toHaveClass("my-class");
    expect(container.firstElementChild!.children).toHaveLength(1);
    expect(screen.getByText("Form")).toHaveClass("max-w-md", "mx-auto");
    rerender(<AuthLayout panel="Welcome">Form</AuthLayout>);
    expect(screen.getByText("Welcome")).toBeInTheDocument();
    expect(screen.getByText("Form")).toHaveClass("lg:w-[480px]");
  });

  it("gives the page one heading, and leaves out empty parts", () => {
    const { container, rerender } = render(
      <AuthForm heading="Sign in" className="my-class">
        Fields
      </AuthForm>
    );
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Sign in");
    expect(container.querySelector("p")).toBeNull();
    expect(container.firstElementChild).toHaveClass("my-class");
    rerender(
      <AuthForm heading="Sign in" description="Welcome back" footer="Need help?">
        Fields
      </AuthForm>
    );
    expect(screen.getByText("Welcome back")).toBeInTheDocument();
    expect(screen.getByText("Need help?")).toBeInTheDocument();
  });

  it("splits ways to sign in with a word", () => {
    render(<AuthDivider label="or with email" className="my-class" />);
    expect(screen.getByRole("separator", { name: "or with email" })).toHaveClass("my-class");
  });

  it("shows panel text only when there is some, and dots only for several slides", () => {
    const { container, rerender } = render(<AuthPanel visual="Picture" dots={1} />);
    expect(container.firstElementChild!.children).toHaveLength(1);
    rerender(
      <AuthPanel
        visual="Picture"
        heading="Give online"
        description="In two taps"
        className="my-class"
      />
    );
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Give online");
    expect(screen.getByText("In two taps")).toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass("my-class");
  });

  it("lights the dot of the open slide", () => {
    render(<AuthPanel visual="Picture" dots={3} activeDot={2} />);
    const dots = [...screen.getByRole("img").children];
    expect(dots.map((dot) => dot.classList.contains("bg-foreground"))).toEqual([
      false,
      false,
      true,
    ]);
  });

  it("puts a link beside a label without making it part of the label", () => {
    render(
      <FormFieldRow
        label="Password"
        htmlFor="password"
        aside={<a href="/forgot">Forgot it?</a>}
        className="my-class"
      >
        <Input id="password" />
      </FormFieldRow>
    );
    expect(screen.getByRole("textbox", { name: "Password" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Forgot it?" })).toBeInTheDocument();
    expect(screen.getByRole("textbox").parentElement).toHaveClass("my-class");
  });

  it("draws an icon in a field without reading it out", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<InputIcon ref={ref} aria-label="Email" icon="@" className="my-class" error />);
    expect(ref.current).toHaveClass("pl-10", "my-class");
    expect(ref.current).toBeInvalid();
    expect(screen.getByText("@")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("Chat", () => {
  it("is a log, so new messages are read out", () => {
    render(
      <ChatThread aria-label="Chat with Ana" className="my-class">
        <ChatMessage>Hi</ChatMessage>
      </ChatThread>
    );
    const log = screen.getByRole("log", { name: "Chat with Ana" });
    expect(log).toHaveClass("my-class");
    expect(log).toHaveAttribute("tabindex", "0");
  });

  it.each([
    [{ author: "Ana", time: "9:41" }, "Ana · 9:41"],
    [{ author: "Ana" }, "Ana"],
    [{ time: "9:41" }, "9:41"],
  ])("shows who wrote and when for %o", (props, expected) => {
    render(<ChatMessage {...props}>Hi</ChatMessage>);
    expect(screen.getByText(expected)).toBeInTheDocument();
  });

  it("puts sent messages on the other side", () => {
    const { container, rerender } = render(
      <ChatMessage side="sent" status="Read" avatar={<i>AD</i>} className="my-class">
        Hi
      </ChatMessage>
    );
    expect(container.firstElementChild).toHaveClass("flex-row-reverse", "my-class");
    expect(screen.getByText("Hi")).toHaveClass("bg-accent");
    expect(screen.getByText("Read")).toBeInTheDocument();
    expect(screen.getByText("AD")).toBeInTheDocument();
    rerender(<ChatMessage>Hi</ChatMessage>);
    expect(container.firstElementChild).not.toHaveClass("flex-row-reverse");
    expect(screen.getByText("Hi")).toHaveClass("bg-surface");
  });

  it("says who is typing in words", () => {
    render(<ChatTyping author="Ana" />);
    expect(screen.getByText("Ana is typing…")).toBeInTheDocument();
  });
});
