import { render, screen } from "@testing-library/react";
import fetchMock from "jest-fetch-mock";
import UserTable from "../components/7-UserTable/UserTable";

fetchMock.enableMocks();

beforeEach(() => {
  fetchMock.resetMocks();
});

describe("UserTable Component", () => {
  test("fetches and displays users in a table", async () => {
    const mockUsers = [
      {
        id: 1,
        name: "Leanne Graham",
        email: "Sincere@april.biz",
        phone: "1-770-736-8031 x56442",
      },
      {
        id: 2,
        name: "Ervin Howell",
        email: "Shanna@melissa.tv",
        phone: "010-692-6593 x09125",
      },
    ];

    fetchMock.mockResponseOnce(JSON.stringify(mockUsers));

    render(<UserTable />);

    const rows = await screen.findAllByTestId("user-row");
    expect(rows).toHaveLength(mockUsers.length);

    expect(screen.getByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("Sincere@april.biz")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("1-770-736-8031 x56442")).toBeInTheDocument();

    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
    expect(screen.getByText("Shanna@melissa.tv")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("010-692-6593 x09125")).toBeInTheDocument();
  });
});
