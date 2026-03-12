import z from "zod";

export const machineFailureSchema = z.object({
    id: z.number().optional(),
    machineId: z.coerce.number({ required_error: "설비명", invalid_type_error: "설비명" })
        .positive("설비명"),
    machineName: z.string().optional(),
    failureCategory: z.string({ required_error: "구분" })
        .min(1, "구분"),
    failureDetail: z.string().optional(),
    failureStart: z.string({ required_error: "시작일시" })
        .min(1, "시작일시"),
    failureEnd: z.string({ required_error: "종료일시" })
        .min(1, "종료일시"),
    inactivityTime: z.string().optional(),
    userName: z.string().optional(),
    failureSolution: z.string().optional(),
    note: z.string().optional(),
});

export type MachineFailureType = z.infer<typeof machineFailureSchema>;