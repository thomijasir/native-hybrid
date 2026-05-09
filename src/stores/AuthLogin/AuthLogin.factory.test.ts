import { describe, expect, it } from "vitest";

import { authUserFactory } from "./AuthLogin.factory";

describe("authUserFactory", () => {
  it("maps API user data into the auth login store model", () => {
    expect(
      authUserFactory({
        id: "82723",
        firstName: "Yanto",
        lastName: "Suryanto",
        age: 18,
      }),
    ).toEqual({
      id: "82723",
      firstName: "Yanto",
      lastName: "Suryanto",
      age: 18,
    });
  });

  it("uses safe defaults when API fields are missing", () => {
    expect(authUserFactory({})).toEqual({
      id: "",
      firstName: "",
      lastName: "",
      age: 0,
    });
  });
});
