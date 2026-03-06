import z from "zod";

export const kpiSchema = z.object({
    defectRate: z.number().positive().optional(),
});

export type KpiType = z.infer<typeof kpiSchema>;
