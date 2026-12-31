import { describe, expect, it } from "vitest";

import { validateProductMeasurements } from "@/lib/product-measurements";

describe("required checkout measurements", () => {
  it("requires both height and weight before the cart can be submitted", () => {
    expect(validateProductMeasurements("", "70").success).toBe(false);
    expect(validateProductMeasurements("165", "").success).toBe(false);
    expect(validateProductMeasurements("", "").success).toBe(false);
    expect(validateProductMeasurements("165", "70").success).toBe(true);
  });

  it("rejects measurements outside the supported ranges", () => {
    expect(validateProductMeasurements("119", "70").success).toBe(false);
    expect(validateProductMeasurements("221", "70").success).toBe(false);
    expect(validateProductMeasurements("165", "29").success).toBe(false);
    expect(validateProductMeasurements("165", "251").success).toBe(false);
  });
});