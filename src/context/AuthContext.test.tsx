import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "./AuthContext";
import { clearToken, getToken } from "../api/client";
import * as authApi from "../api/auth";

function Consumer() {
  const { isAuthenticated, login, logout } = useAuth();
  return (
    <div>
      <span data-testid="status">{isAuthenticated ? "in" : "out"}</span>
      <button onClick={() => login("me@example.com", "hunter2")}>login</button>
      <button onClick={() => logout()}>logout</button>
    </div>
  );
}

describe("AuthContext", () => {
  afterEach(() => {
    clearToken();
    vi.restoreAllMocks();
  });

  it("starts unauthenticated and has no stored token", () => {
    render(
      <AuthProvider>
        <Consumer />
      </AuthProvider>,
    );
    expect(screen.getByTestId("status")).toHaveTextContent("out");
    expect(getToken()).toBeNull();
  });

  it("stores the token and flips to authenticated on login", async () => {
    vi.spyOn(authApi, "login").mockResolvedValue({
      access_token: "issued-token",
      token_type: "bearer",
    });
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <Consumer />
      </AuthProvider>,
    );
    await act(() => user.click(screen.getByText("login")));

    expect(screen.getByTestId("status")).toHaveTextContent("in");
    expect(getToken()).toBe("issued-token");
  });

  it("clears the token on logout even if the API call fails", async () => {
    vi.spyOn(authApi, "login").mockResolvedValue({
      access_token: "issued-token",
      token_type: "bearer",
    });
    vi.spyOn(authApi, "logout").mockRejectedValue(new Error("network down"));
    const user = userEvent.setup();

    render(
      <AuthProvider>
        <Consumer />
      </AuthProvider>,
    );
    await act(() => user.click(screen.getByText("login")));
    await act(() => user.click(screen.getByText("logout")));

    expect(screen.getByTestId("status")).toHaveTextContent("out");
    expect(getToken()).toBeNull();
  });
});
