import { render, screen } from "@testing-library/react";
import ListOfLi from "../components/2-ListOfLi/ListOfLi";

describe("ListOfLi component", () => {
  test("renders correct number of <li> elements", () => {
    const usernames = ["john", "sam", "jasem", "tom"];
    render(<ListOfLi usernames={usernames} />);
    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(usernames.length);
  });

  test('renders correct number of <li> elements for ["sara", "fatemeh"]', () => {
    const usernames = ["sara", "fatemeh"];
    render(<ListOfLi usernames={usernames} />);
    const listItems = screen.getAllByRole("listitem");
    expect(listItems).toHaveLength(2);
  });
});
