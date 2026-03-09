import z from "zod";

export const machineInspectionSchema = z.object({
    id: z.number().optional(),
    machineId: z.coerce.number({ required_error: "설비명", invalid_type_error: "설비명" })
        .positive("설비명"),
    machineName: z.string().optional(),
    inspectionAt: z.string({ required_error: "점검일자" })
        .min(1, "점검일자"),
    inspectionCategory: z.string({ required_error: "점검분류" })
        .min(1, "점검분류"),
    inspectionDetail: z.string({ required_error: "점검내용" })
        .min(1, "점검내용"),
    inspectionResult: z.string().optional(),
    specialNote: z.string().optional(),
    userName: z.string().optional(),
});

export type MachineInspectionType = z.infer<typeof machineInspectionSchema>;