import z from "zod";

export const adjustmentSchema = z.object({
    id: z.number().optional(),
    stockItemId: z.number().optional(),
    stockCategory: z.string().optional(),
    itemName: z.string().optional(),
    spec: z.string().optional(),
    unit: z.string().optional(),
    stockAmount: z.coerce.number().optional(),
    stockUnit: z.string().optional(),
    unitAmount: z.coerce.number().optional(),
    createdAt: z.string().optional(),
    beforeAmount: z.coerce.number().optional(),
    changeAmount: z.coerce.number().optional(),
    changeReason: z.string().optional(),
    userName: z.string().optional(),
    note: z.string().optional(),
});

export type AdjustmentType = z.infer<typeof adjustmentSchema>;