import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoContainer from "../components/6-TodoApp/TodoContainer";

describe("Todo App Integration", () => {
  test("renders one <li> after submitting one todo", () => {
    render(<TodoContainer />);

    const input = screen.getByPlaceholderText("write a todo");
    const button = screen.getByRole("button", { name: /add todo/i });

    fireEvent.change(input, { target: { value: "Buy milk" } });
    fireEvent.click(button);

    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(1);
    expect(listItems[0]).toHaveTextContent("Buy milk");
  });

  test("renders multiple <li> after submitting multiple todos", () => {
    render(<TodoContainer />);

    const input = screen.getByPlaceholderText("write a todo");
    const button = screen.getByRole("button", { name: /add todo/i });

    fireEvent.change(input, { target: { value: "Buy milk" } });
    fireEvent.click(button);

    fireEvent.change(input, { target: { value: "Walk dog" } });
    fireEvent.click(button);

    fireEvent.change(input, { target: { value: "Read book" } });
    fireEvent.click(button);

    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(3);
    expect(listItems.map((li) => li.textContent)).toEqual([
      "Buy milk",
      "Walk dog",
      "Read book",
    ]);
  });
});
