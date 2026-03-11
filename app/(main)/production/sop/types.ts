import z from "zod";

export const sopSchema = z.object({
    id: z.number().optional(),
    sopCode: z.string().optional(),
    sopName: z.string().optional(),
    version: z.string().optional(),
    fileIds: z.array(z.number()).optional(),
    fileNames: z.array(z.string()).optional(),
    isUsed: z.boolean().optional(),
    createdAt: z.string().optional(),
    note: z.string().optional(),
});

export type SopType = z.infer<typeof sopSchema>;