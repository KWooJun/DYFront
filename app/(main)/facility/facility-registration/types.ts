import z from "zod";

export const machineSchema = z.object({
    id: z.number().optional(),
    machineId: z.string().optional(),
    machineName: z.string().optional(),
    spec: z.string().optional(),
    processName: z.string().optional(),
    purchaseYear: z.string().optional(),
    amount: z.coerce.number().optional(),
    unit: z.string().optional(),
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