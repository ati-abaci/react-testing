import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import LiveInput from "../components/5-LiveInput/LiveInput";

describe("LiveInput component", () => {
  test('renders an input element with placeholder "Enter a text"', () => {
    render(<LiveInput />);
    const inputEl = screen.getByPlaceholderText("Enter a text");
    expect(inputEl).toBeInTheDocument();
  });

  test("renders a h2 element", () => {
    render(<LiveInput />);
    const headingEl = screen.getByRole("heading", { level: 2 });
    expect(headingEl).toBeInTheDocument();
  });

  test("updates h2 text when user types in the input", () => {
    render(<LiveInput />);
    const inputEl = screen.getByPlaceholderText("Enter a text");
    const headingEl = screen.getByRole("heading", { level: 2 });

    fireEvent.change(inputEl, { target: { value: "Hello World" } });

    expect(headingEl).toHaveTextContent("Hello World");
  });
});
