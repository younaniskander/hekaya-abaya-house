import { z } from "zod";

export const productMeasurementsSchema = z.object({
  height: z.number().int().min(120).max(220),
  weight: z.number().int().min(30).max(250),
});

export function validateProductMeasurements(height: string, weight: string) {
  return productMeasurementsSchema.safeParse({
    height: height.trim() === "" ? Number.NaN : Number(height),
    weight: weight.trim() === "" ? Number.NaN : Number(weight),
  });
}