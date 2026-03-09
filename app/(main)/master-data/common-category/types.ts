// app/(pages)/master-data/common-category/types.ts
import { z } from "zod";

export const CommonCategorySchema = z.object({
  id: z.number().optional(),
  parentId: z.number().nullable().optional(),
  userId: z.number().optional(),  // optional로 변경
  categoryName: z.string().min(1, "카테고리명은 필수입니다."),
});

export type CommonCategoryType = z.infer<typeof CommonCategorySchema> & {
  userName?: string;
  isUsed?: number;
  createdAt?: string;
};