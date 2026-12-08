import { afterEach, expect, test, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import App from "./App";
import { api } from "./services/api";
vi.mock("./services/api", () => ({ api: { get: vi.fn() } }));
afterEach(() => {
  cleanup();
  vi.resetAllMocks();
});
test("shows successful connection", async () => {
  api.get.mockResolvedValue({ data: { status: "ok" } });
  render(<App />);
  expect(
    await screen.findByText("API and database connected."),
  ).toBeInTheDocument();
});
test("shows API failure", async () => {
  api.get.mockRejectedValue(new Error("offline"));
  render(<App />);
  expect(
    await screen.findByText("API unavailable. Start the backend and retry."),
  ).toBeInTheDocument();
});
