import z from "zod";

export const machineInspectionSchema = z.object({
    id: z.number().optional(),
    machineId: z.coerce.number(),
    machineName: z.string().optional(),
    inspectionAt: z.string({ required_error: "점검일" })
        .min(1, "점검일"),
    inspectionCategory: z.string({ required_error: "점검항목" })
        .min(1, "점검항목"),
    inspectionDetail: z.string().optional(),
    inspectionResult: z.string().optional(),
    specialNote: z.string().optional(),
    userName: z.string().optional(),
});

export type MachineInspectionType = z.infer<typeof machineInspectionSchema>;