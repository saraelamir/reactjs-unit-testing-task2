import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import Counter from "../components/Counter";
import userEvent from "@testing-library/user-event";

describe("Counter Component", () => {

  //  Test 1: Initial Render - renders without crashing and shows 0
  test("should render and display initial count of 0", () => {
    render(<Counter />);
    const p = screen.getByText(/count:/i);
    expect(p.textContent).toBe("Count: 0");
  });

  //  Test 2: User Interaction - Increment
  test("should increment the counter to 1 after clicking Increment button", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    const p = screen.getByText(/count:/i);

    const incrementBtn = screen.getByRole("button", { name: "Increment" });
    await user.click(incrementBtn);

    expect(p.textContent).toBe("Count: 1");
  });

  //  Test 3: User Interaction - Decrement
  test("should decrement the counter after clicking Decrement button", async () => {
    const user = userEvent.setup();
    render(<Counter />);
    const p = screen.getByText(/count:/i);

    const incrementBtn = screen.getByRole("button", { name: "Increment" });
    const decrementBtn = screen.getByRole("button", { name: "Decrement" });

    await user.click(incrementBtn);
    expect(p.textContent).toBe("Count: 1");

    await user.click(decrementBtn);
    expect(p.textContent).toBe("Count: 0");
  });
});
