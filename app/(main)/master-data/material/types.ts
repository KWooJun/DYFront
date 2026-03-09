import { z } from "zod";

export const RawMaterialSchema = z.object({
  id: z.number().optional(),
  contractorId: z.number().optional(),
  category: z.string().optional(),
  materialsName: z.string().min(1, "자재명은 필수입니다."),
  width: z.coerce.number().min(0),
  depth: z.coerce.number().min(0),
  height: z.coerce.number().min(0),
  unit: z.string().min(1, "단위는 필수입니다."),
  note: z.string().optional(),
  createdAt: z.string().optional().nullable(),
});

export type RawMaterialType = z.infer<typeof RawMaterialSchema>;