import z from "zod";

export const inoutSchema = z.object({
    id: z.number().optional(),
    stockCategory: z.string().optional(),
    itemName: z.string().optional(),
    spec: z.string().optional(),
    unit: z.string().optional(),
    stockAmount: z.coerce.number().optional(),
    stockUnit: z.preprocess((val) => val ?? "", z.string().min(1, "단위")),
    unitAmount: z.coerce.number().optional(),
    minimumAmount: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number().nullable().refine((val) => val !== null, "최소수량")
    ),
    note: z.string().optional(),
});

export type InOutType = z.infer<typeof inoutSchema>;