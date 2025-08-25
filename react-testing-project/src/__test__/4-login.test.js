import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Login from "../components/4-Login/Login";

describe("Login component", () => {
  test("renders a button", () => {
    render(<Login />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  test('button displays "login" as initial text', () => {
    render(<Login />);
    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("login");
  });

  test('button text changes to "logout" when clicked', () => {
    render(<Login />);
    const button = screen.getByRole("button");

    fireEvent.click(button);

    expect(button).toHaveTextContent("logout");
  });
});
