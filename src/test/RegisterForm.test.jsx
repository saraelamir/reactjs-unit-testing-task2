import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import RegisterForm from "../components/RegisterForm";
import userEvent from "@testing-library/user-event";


describe("RegisterForm component", () => {

    test("should display rquired errors when submitting an empty form",async () => {
        const user = userEvent.setup()
        const mockFun=vi.fn()
        
        render(<RegisterForm onSubmitSuccess={mockFun} />)

        const btn = screen.getByRole('button', { name: 'Register' })
       await user.click(btn)
        expect(screen.getByText('Username is required')).toBeInTheDocument()
        expect(screen.getByText('Email is required')).toBeInTheDocument()
        expect(mockFun).not.toHaveBeenCalled()
    })
})