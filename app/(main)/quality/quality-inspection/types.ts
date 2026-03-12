import z from "zod";

export const qualityAnalysisSchema = z.object({
    id: z.number().optional(),
    testSerialNumber: z.string().optional(),
    analysisDate: z.string({ required_error: "분석일자" }).min(1, "분석일자"),
    workSerialNumber: z.string({ required_error: "작업번호" }).min(1, "작업번호"),
    spec: z.string().optional(),
    productName: z.string().optional(),
    spec: z.string().optional(),
    productionUnit: z.string().optional(),
    userName: z.string().optional(),
    inspectionTemperature: z.coerce.number().optional(),
    inspectionPressure: z.coerce.number().optional(),
    inspectionWeight: z.coerce.number().optional(),
    inspectionVisual: z.string({ required_error: "육안검사" }).min(1, "육안검사"),
    analysisResults: z.string({ required_error: "분석결과" }).min(1, "분석결과"),
    analysisNote: z.string().optional(),
});

export type QualityAnalysisType = z.infer<typeof qualityAnalysisSchema>;