import z from "zod";

export const qualityAnalysisSchema = z.object({
    id: z.number().optional(),
    analysisDate: z.string().optional(),
    workSerialNumber: z.string().optional(),
    productName: z.string().optional(),
    spec: z.string().optional(),
    defectType: z.string({ required_error: "불량유형" }).min(1, "불량유형"),
    badPercent: z.coerce.number().optional(),
    defectReason: z.string({ required_error: "불량원인" }).min(1, "불량원인"),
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