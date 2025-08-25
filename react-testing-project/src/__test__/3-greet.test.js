import { render, screen } from "@testing-library/react";
import Greet from "../components/3-Greet/Greet";

describe("Greet component", () => {
  test('renders "hello " when no name prop is passed', () => {
    render(<Greet />);
    const greeting = screen.getByText(/^hello\s*$/);
    expect(greeting).toBeInTheDocument();
  });

  test('renders "hello [name]" when name prop is passed', () => {
    render(<Greet name="Moon" />);
    const greeting = screen.getByText("hello Moon");
    expect(greeting).toBeInTheDocument();
  });
});
