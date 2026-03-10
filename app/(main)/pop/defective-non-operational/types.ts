import z from "zod";

export const defectiveSchema = z.object({
    id: z.number().optional(),
    machineId: z.number().optional(),
    machineName: z.string().optional(),
    failureDetail: z.string().optional(),
    failureStart: z.string().optional(),
    failureEnd: z.string().optional(),
    failureSolution: z.string().optional(),
    userName: z.string().optional(),
    inactivityTime: z.string().optional(),
    note: z.string().optional(),
});

export type DefectiveType = z.infer<typeof defectiveSchema>;