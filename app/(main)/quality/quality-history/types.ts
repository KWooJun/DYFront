import z from "zod";

export const qualityAnalysisSchema = z.object({
    id: z.number().optional(),
    workSerialNumber: z.string().optional(),
    productName: z.string().optional(),
    spec: z.string().optional(),
    width: z.coerce.number().optional(),
    depth: z.coerce.number().optional(),
    height: z.coerce.number().optional(),
    analysisDate: z.string().optional(),
    testSerialNumber: z.string().optional(),
    userName: z.string().optional(),
    inspectionTemperature: z.coerce.number().optional(),
    inspectionPressure: z.coerce.number().optional(),
    inspectionWeight: z.coerce.number().optional(),
    inspectionVisual: z.string().optional(),
    analysisResults: z.string().optional(),
    analysisNote: z.string({ required_error: "비고" }).min(1, "비고"),
});

export type QualityAnalysisType = z.infer<typeof qualityAnalysisSchema>;