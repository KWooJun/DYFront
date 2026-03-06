import z from "zod";

export const productionStatusSchema = z.object({
    month: z.string(),
    totalPlanAmount: z.number(),
    totalProductionAmount: z.number(),
    achievementRate: z.number(),
});

export type ProductionStatusType = z.infer<typeof productionStatusSchema>;