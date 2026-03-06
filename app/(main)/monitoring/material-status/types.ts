import z from "zod";

export const kpiSchema = z.object({
    stockCategory: z.string().nullable(),
    itemName: z.string().nullable(),
    width: z.number().nullable(),
    depth: z.number().nullable(),
    height: z.number().nullable(),
    unit: z.string().nullable(),
    stockAmount: z.number().nullable(),
    stockUnit: z.string().nullable(),
    userName: z.string().nullable(),
    note: z.string().nullable(),
});

export type KpiType = z.infer<typeof kpiSchema>;