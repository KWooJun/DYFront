import { z } from "zod";

export const CustomerSchema = z.object({
  id: z.number().optional(),
  category: z.string().min(1, "구분은 필수입니다."),
  code: z.coerce.number().optional(),
  contractorName: z.string().min(1, "거래처명은 필수입니다."),
  bossName: z.string().optional(),
  phone: z.string().optional(),
  fax: z.string().optional(),
  address: z.string().optional(),
  categoryBusiness: z.string().optional(),
  note: z.string().optional(),
  createdAt: z.string().optional(),
});

export type CustomerType = z.infer<typeof CustomerSchema>;