import z from "zod";

export const sopSchema = z.object({
    id: z.number().optional(),
    sopCode: z.preprocess((val) => val ?? "", z.string().min(1, "SOP코드")),
    sopName: z.preprocess((val) => val ?? "", z.string().min(1, "SOP명")),
    version: z.string().optional(),
    fileIds: z.array(z.number()).optional(),
    fileNames: z.array(z.string()).optional(),
    isUsed: z.boolean({ required_error: "사용여부" }),
    createdAt: z.string().optional(),
    note: z.string().optional(),
    files: z.array(z.object({
        fileId: z.number().nullable(),
        fileName: z.string(),
    })).optional(),
});

export type SopType = z.infer<typeof sopSchema>;