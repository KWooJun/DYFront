import { z } from "zod";

export const ProductionPlanSchema = z.object({
  id: z.number().optional(),
  userId: z.number().optional(),
  createUserName: z.string().optional(),
  defYear: z.coerce.number().min(1, "연도는 필수입니다."),
  defMonth: z.coerce.number().min(1).max(12),
  planTitle: z.string().optional(),
  keepFileIds: z.array(z.number()).optional(),
});

export type ProductionPlanType = z.infer<typeof ProductionPlanSchema> & {
  fileId?: number[];
  fileName?: string[];
  fileIds?: string | null;
  fileNames?: string | null;
  createdAt?: string | null;  // 추가
};

export const ProductionPlanDetailSchema = z.object({
  id: z.number().optional(),
  productionPlanId: z.number().optional(),
  contractorId: z.number().optional(),
  productsId: z.number().optional(),
  stockItemId: z.number().optional(),
  planAmount: z.coerce.number().optional(),
  width: z.coerce.number().optional(),
  depth: z.coerce.number().optional(),
  height: z.coerce.number().optional(),
});

export type ProductionPlanDetailType = z.infer<typeof ProductionPlanDetailSchema> & {
  productName?: string | null;
  materialsName?: string | null;
  productionAmount?: number;
  productionUnit?: string | null;
  note?: string | null;
  createdAt?: string | null;  // 추가
};