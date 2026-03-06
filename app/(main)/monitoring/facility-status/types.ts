import z from "zod";

export const kpiSchema = z.object({
    machineName: z.string().nullable(),
    temperature: z.number().nullable(),
    powerValue: z.number().nullable(),
    status: z.string().nullable(),
    activityTime: z.string().nullable(),
    pressure: z.number().nullable(),
    inactivityTime: z.string().nullable(),
});

export type KpiType = z.infer<typeof kpiSchema>;