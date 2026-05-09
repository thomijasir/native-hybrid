import { afterEach, describe, expect, it, vi } from "vitest";

const payload = {
  username: "Yanto",
  password: "secret",
  expiresInMins: 30,
};

describe("useAuthLoginStore", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    vi.resetModules();
  });

  it("stores and returns mapped data after a successful login", async () => {
    vi.useFakeTimers();
    const { useAuthLoginStore } = await import(".");
    const { actions, values } = useAuthLoginStore();

    const resultPromise = actions.login(payload);

    expect(values.authLogin.loading).toBe(true);
    expect(values.authLogin.error).toBeNull();

    await vi.advanceTimersByTimeAsync(1000);
    const result = await resultPromise;

    expect(result).toEqual({
      ok: true,
      data: {
        id: "82723",
        firstName: "Yanto",
        lastName: "Suryanto",
        age: 18,
      },
    });
    expect(values.authLogin).toEqual({
      data: {
        id: "82723",
        firstName: "Yanto",
        lastName: "Suryanto",
        age: 18,
      },
      loading: false,
      error: null,
    });
  });

  it("stores and returns a normalized error after a failed login", async () => {
    vi.doMock("./service", () => ({
      loginService: vi.fn(() => Promise.reject(new Error("network failed"))),
    }));

    const { useAuthLoginStore } = await import(".");
    const { actions, values } = useAuthLoginStore();

    const result = await actions.login(payload);

    expect(result).toEqual({
      ok: false,
      error: { message: "something went wrong" },
    });
    expect(values.authLogin.loading).toBe(false);
    expect(values.authLogin.error).toEqual({
      message: "something went wrong",
    });
  });
});
