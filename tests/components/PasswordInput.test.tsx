import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import PasswordInput from "@/components/PasswordInput"

describe("PasswordInput", () => {
  it("renders with label and password input", () => {
    render(
      <PasswordInput id="password" label="Password" value="" onChange={() => {}} />
    )
    const input = screen.getByLabelText("Password")
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute("type", "password")
  })

  it("clicking toggle changes input type to text", async () => {
    render(
      <PasswordInput id="password" label="Password" value="" onChange={() => {}} />
    )
    const input = screen.getByLabelText("Password")
    const toggle = screen.getByRole("button", { name: "Show password" })

    await userEvent.click(toggle)
    expect(input).toHaveAttribute("type", "text")
  })

  it("clicking toggle twice reverts input type to password", async () => {
    render(
      <PasswordInput id="password" label="Password" value="" onChange={() => {}} />
    )
    const input = screen.getByLabelText("Password")
    const toggle = screen.getByRole("button", { name: "Show password" })

    await userEvent.click(toggle)
    expect(input).toHaveAttribute("type", "text")

    const hideToggle = screen.getByRole("button", { name: "Hide password" })
    await userEvent.click(hideToggle)
    expect(input).toHaveAttribute("type", "password")
  })

  it("calls onChange when user types", async () => {
    const handleChange = vi.fn()
    render(
      <PasswordInput id="password" label="Password" value="" onChange={handleChange} />
    )
    await userEvent.type(screen.getByLabelText("Password"), "a")
    expect(handleChange).toHaveBeenCalled()
  })
})
