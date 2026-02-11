import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import Avatar from "@/components/Avatar"

describe("Avatar", () => {
  it("renders successfully", () => {
    render(<Avatar name="John Doe" />)
    const avatar = screen.getByText("J")
    expect(avatar).toBeInTheDocument()
  })

  it("displays first letter for single word name", () => {
    render(<Avatar name="Alice" />)
    expect(screen.getByText("A")).toBeInTheDocument()
  })

  it("displays first two uppercase letters for PascalCase name", () => {
    render(<Avatar name="JohnDoe" />)
    expect(screen.getByText("JD")).toBeInTheDocument()
  })

  it("displays first two uppercase letters for multiple uppercase in PascalCase", () => {
    render(<Avatar name="AliceBobCharlie" />)
    expect(screen.getByText("AB")).toBeInTheDocument()
  })

  it("displays first letter for lowercase name", () => {
    render(<Avatar name="alice" />)
    expect(screen.getByText("A")).toBeInTheDocument()
  })
})
