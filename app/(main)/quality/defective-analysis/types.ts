import z from "zod";

export const qualityAnalysisSchema = z.object({
    id: z.number().optional(),
    analysisDate: z.string().optional(),
    workSerialNumber: z.string().optional(),
    productName: z.string().optional(),
    spec: z.string().optional(),
    defectType: z.string().optional(),
    badPercent: z.coerce.number().optional(),
    defectReason: z.string().optional(),
    userName: z.string().optional(),
    analysisNote: z.string().optional(),
    fileIds: z.array(z.number()).optional(),
    fileNames: z.array(z.string()).optional(),
    files: z.array(z.object({
        fileId: z.coerce.number().nullable().optional(),  // coerce 추가
        fileName: z.string(),
    })).optional(),
});

export type QualityAnalysisType = z.infer<typeof qualityAnalysisSchema>;