import z from "zod";

export const inoutSchema = z.object({
    id: z.number().optional(),
    stockCategory: z.string().optional(),
    itemName: z.string().optional(),
    spec: z.string().optional(),
    unit: z.string().optional(),
    stockAmount: z.coerce.number().optional(),
    stockUnit: z.string().optional(),
    unitAmount: z.coerce.number().optional(),
    minimumAmount: z.coerce.number().optional(),
    note: z.string().optional(),
});

export type InOutType = z.infer<typeof inoutSchema>;