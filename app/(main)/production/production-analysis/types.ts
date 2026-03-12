import z from "zod";

export const analysisSchema = z.object({
    id: z.number().optional(),
    defYear: z.coerce.number().optional(),
    defMonth: z.coerce.number().optional(),
    defYearMonth: z.string().optional(),
    productName: z.string().optional(),
    planAmount: z.coerce.number().optional(),
    productionDate: z.string().optional(),
    productionAmount: z.coerce.number().optional(),
    productionUnit: z.string().optional(),
    achievementRate: z.coerce.number().optional(),
    cumulativeProduction: z.coerce.number().optional(),
    cumulativeAchievementRate: z.coerce.number().optional(),
    note: z.preprocess((val) => val ?? "", z.string().min(1, "비고")),
    noteId: z.number().optional(),
});

export type AnalysisType = z.infer<typeof analysisSchema>;