import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import RegistrationForm from "../components/RegistrationForm";
import userEvent from "@testing-library/user-event";

describe("RegistrationForm Component", () => {

  //  Test 1: Input Typing - typing updates field values
  test("should update input values when user types", async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    const usernameInput = screen.getByRole("textbox", { name: /username/i });
    const emailInput = screen.getByRole("textbox", { name: /email/i });

    await user.type(usernameInput, "Ahmed");
    await user.type(emailInput, "ahmed@example.com");

    expect(usernameInput.value).toBe("Ahmed");
    expect(emailInput.value).toBe("ahmed@example.com");
  });

  //  Test 2: Validation - invalid password shows error message
  test("should show error message when password is less than 6 characters", async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    const usernameInput = screen.getByRole("textbox", { name: /username/i });
    const emailInput = screen.getByRole("textbox", { name: /email/i });
    const passwordInput = screen.getByPlaceholderText(/enter password/i);

    await user.type(usernameInput, "Ahmed");
    await user.type(emailInput, "ahmed@example.com");
    await user.type(passwordInput, "123");

    // fire submit directly since button is disabled with invalid password
    fireEvent.submit(screen.getByRole("form"));

    expect(
      screen.getByText("Password must be at least 6 characters")
    ).toBeInTheDocument();
  });

  //  Test 3: Button State - disabled initially, enabled when form is valid
  test("should have Submit button disabled initially and enabled when form is valid", async () => {
    const user = userEvent.setup();
    render(<RegistrationForm />);

    const usernameInput = screen.getByRole("textbox", { name: /username/i });
    const emailInput = screen.getByRole("textbox", { name: /email/i });
    const passwordInput = screen.getByPlaceholderText(/enter password/i);
    const submitBtn = screen.getByRole("button", { name: /submit/i });

    // Initially disabled
    expect(submitBtn).toBeDisabled();

    // Fill valid data
    await user.type(usernameInput, "Ahmed");
    await user.type(emailInput, "ahmed@example.com");
    await user.type(passwordInput, "123456");

    // Now enabled
    expect(submitBtn).toBeEnabled();
  });
});
