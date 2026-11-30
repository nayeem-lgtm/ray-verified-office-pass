import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { lookup } = vi.hoisted(() => ({ lookup: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => lookup }));
vi.mock("@/lib/employees.functions", () => ({ lookupEmployee: vi.fn() }));
vi.mock("@/components/SiteHeader", () => ({ SiteHeader: () => null }));
vi.mock("@/components/SiteFooter", () => ({ SiteFooter: () => null }));
import { Route } from "@/routes/index";

describe("Employee ID request", () => {
  beforeEach(() => {
    lookup.mockReset();
    HTMLElement.prototype.scrollIntoView = vi.fn();
  });
  afterEach(cleanup);

  function openForm() {
    const Component = Route.options.component;
    if (!Component) throw new Error("ID page component missing");
    render(<QueryClientProvider client={new QueryClient({ defaultOptions: { mutations: { retry: false } } })}><Component /></QueryClientProvider>);
  }

  it("rejects whitespace without making a lookup and returns focus to the input", () => {
    openForm();
    const input = screen.getByRole("textbox", { name: "Employee ID" });
    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.click(screen.getByRole("button", { name: "Get My ID" }));
    expect(lookup).not.toHaveBeenCalled();
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  it("submits a trimmed ID and brings the returned result into view", async () => {
    lookup.mockResolvedValue({ found: false });
    openForm();
    fireEvent.change(screen.getByRole("textbox", { name: "Employee ID" }), { target: { value: " RAY-1001 " } });
    fireEvent.click(screen.getByRole("button", { name: "Get My ID" }));
    await waitFor(() => expect(lookup).toHaveBeenCalledWith({ data: { employeeId: "RAY-1001" } }));
    await waitFor(() => expect(HTMLElement.prototype.scrollIntoView).toHaveBeenCalled());
    expect(screen.getByRole("region", { name: "Employee ID result" })).toHaveFocus();
  });
});