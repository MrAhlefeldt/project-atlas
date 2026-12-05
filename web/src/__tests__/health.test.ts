
// @vitest-environment node

import { expect, test } from "vitest";
import { GET } from "@/app/api/health/route";

test("health endpoint returns a successful response", async () => {
  const response = GET();

  expect(response.status).toBe(200);

  const body = await response.json();

  expect(body).toEqual({
    status: "ok",
    service: "project-atlas",
  });
});
