import z from "zod";

export const machineSchema = z.object({
    id: z.number().optional(),
    machineId: z.coerce.number().optional(),
    machineName: z.preprocess(
        (val) => val ?? "",
        z.string().min(1, "설비")
    ),
    spec: z.preprocess(
        (val) => val ?? "",
        z.string().min(1, "규격")
    ),
    processName: z.preprocess(
        (val) => val ?? "",
        z.string().min(1, "공정명")
    ),
    purchaseYear: z.string().optional(),
    amount: z.coerce.number().optional(),
    unit: z.preprocess(
        (val) => val ?? "",
        z.string().min(1, "단위")
    ),
    installLocation: z.string().optional(),
    asCompany: z.string().optional(),
    note: z.string().optional(),
    fileName: z.string().optional(),
    files: z.array(z.object({
        fileId: z.number().nullable(),
        fileName: z.string(),
    })).optional(),
});

export type MachineType = z.infer<typeof machineSchema>;