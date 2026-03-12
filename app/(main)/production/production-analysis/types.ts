import z from "zod";

export const analysisSchema = z.object({
    id: z.number().optional(),
    // 상단 테이블 (생산계획 분석)
    defYear: z.coerce.number().optional(),
    defMonth: z.coerce.number().optional(),
    defYearMonth: z.string().optional(),
    productName: z.string().optional(),
    planAmount: z.coerce.number().optional(),
    // 하단 테이블 (생산실적 상세)
    productionDate: z.string().optional(),
    productionAmount: z.coerce.number().optional(),
    productionUnit: z.string().optional(),
    achievementRate: z.coerce.number().optional(),
    cumulativeProduction: z.coerce.number().optional(),
    cumulativeAchievementRate: z.coerce.number().optional(),
    note: z.string().optional(),
    noteId: z.number().optional(),
});

export type AnalysisType = z.infer<typeof analysisSchema>;