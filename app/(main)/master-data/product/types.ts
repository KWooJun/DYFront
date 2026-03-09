import { z } from "zod";

export const ProductSchema = z.object({
  id: z.number().optional(),
  commonCategoryId: z.number().optional(),
  materialsId: z.number().optional(),
  categoryName: z.string().optional(),
  materialsName: z.string().optional(),
  productName: z.string().min(1, "품명은 필수입니다."),
  width: z.coerce.number().min(0),
  depth: z.coerce.number().min(0),
  height: z.coerce.number().min(0),
  unit: z.string().min(1, "단위는 필수입니다."),
  weight: z.coerce.number().optional().nullable(),
  note: z.string().optional(),
  createdAt: z.string().optional().nullable(),
});

export type ProductType = z.infer<typeof ProductSchema>;