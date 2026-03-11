import z from "zod";

export const performanceSchema = z.object({
    workEndDate: z.string().optional(),
    workSerialNumber: z.string().optional(),
    productName: z.string().optional(),
    spec: z.string().optional(),
    contractorName: z.string().optional(),
    lotNumber: z.string().optional(),
    useAmount: z.coerce.number().optional(),
    useUnit: z.string().optional(),
    productionAmount: z.coerce.number().optional(),
    productionUnit: z.string().optional(),
    unitAmount: z.coerce.number().optional(),
});

export type PerformanceType = z.infer<typeof performanceSchema>;