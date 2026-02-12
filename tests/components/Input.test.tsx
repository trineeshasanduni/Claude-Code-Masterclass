import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, it, expect, vi } from "vitest"
import Input from "@/components/Input"

describe("Input", () => {
  it("renders with label and input field", () => {
    render(
      <Input type="email" id="email" label="Email" value="" onChange={() => {}} />
    )
    expect(screen.getByLabelText("Email")).toBeInTheDocument()
  })

  it("calls onChange when user types", async () => {
    const handleChange = vi.fn()
    render(
      <Input type="email" id="email" label="Email" value="" onChange={handleChange} />
    )
    await userEvent.type(screen.getByLabelText("Email"), "a")
    expect(handleChange).toHaveBeenCalled()
  })

  it("applies required attribute", () => {
    render(
      <Input type="email" id="email" label="Email" value="" onChange={() => {}} required />
    )
    expect(screen.getByLabelText("Email")).toBeRequired()
  })

  it("shows placeholder text", () => {
    render(
      <Input
        type="email"
        id="email"
        label="Email"
        value=""
        onChange={() => {}}
        placeholder="you@example.com"
      />
    )
    expect(screen.getByPlaceholderText("you@example.com")).toBeInTheDocument()
  })
})
