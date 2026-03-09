import z from "zod";

export const machineFailureSchema = z.object({
    id: z.number().optional(),
    machineId: z.coerce.number({ required_error: "설비명", invalid_type_error: "설비명" })
        .positive("설비명"),
    machineName: z.string().optional(),
    failureCategory: z.string({ required_error: "고장분류" })
        .min(1, "고장분류"),
    failureDetail: z.string({ required_error: "고장내용" })
        .min(1, "고장내용"),
    failureStart: z.string({ required_error: "고장시작일시" })
        .min(1, "고장시작일시"),
    failureEnd: z.string().optional(),
    inactivityTime: z.string().optional(),
    userName: z.string().optional(),
    failureSolution: z.string().optional(),
    note: z.string().optional(),
});

export type MachineFailureType = z.infer<typeof machineFailureSchema>;