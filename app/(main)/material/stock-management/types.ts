import z from "zod";

export const inoutSchema = z.object({
    id: z.number().optional(),
    stockInOut: z.string().optional(),
    inoutDate: z.string().optional(),
    stockCategory: z.string().optional(),
    lotNumber: z.string().optional(),
    itemName: z.string().optional(),
    spec: z.string().optional(),
    stockUnit: z.string().optional(),
    quantity: z.coerce.number().optional(),
    unitAmount: z.coerce.number().optional(),
    unit: z.string().optional(),
    note: z.string().optional(),
    stockItemId: z.number().optional(),
});

export type InOutType = z.infer<typeof inoutSchema>;