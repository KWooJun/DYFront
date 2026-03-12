import z from "zod";

export const adjustmentSchema = z.object({
    id: z.number().optional(),
    stockItemId: z.number().optional(),
    stockCategory: z.string().optional(),
    itemName: z.preprocess((val) => val ?? "", z.string().min(1, "품명")),
    spec: z.string().optional(),
    unit: z.string().optional(),
    stockAmount: z.coerce.number().optional(),
    stockUnit: z.string().optional(),
    unitAmount: z.coerce.number().optional(),
    createdAt: z.string().optional(),
    beforeAmount: z.coerce.number().optional(),
    changeAmount: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number().nullable().refine((val) => val !== null, "실재고")
    ),
    changeReason: z.string().optional(),
    userName: z.string().optional(),
    note: z.string().optional(),
});

export type AdjustmentType = z.infer<typeof adjustmentSchema>;