import z from "zod";

export const defectiveSchema = z.object({
    id: z.number().optional(),
    machineId: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number({ required_error: "설비명" }).nullable().refine((val) => val !== null, "설비명")
    ),
    machineName: z.string().optional(),
    failureDetail: z.string().optional(),
    failureStart: z.string().min(1, "시작일시"),
    failureEnd: z.string().min(1, "종료일시"),
    failureSolution: z.string().optional(),
    userName: z.string().optional(),
    inactivityTime: z.string().optional(),
    note: z.string().optional(),
});

export type DefectiveType = z.infer<typeof defectiveSchema>;