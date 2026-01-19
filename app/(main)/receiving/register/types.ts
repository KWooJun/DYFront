import z from "zod";

export const ReceivingSchema = z.object({
  id: z.number().positive().optional(),
  projectId: z.string().nullable().optional(), //프로젝트 ID
  productId: z.number(), //제품 ID
  productName: z.string().nullable().optional(), //제품명
  ratedCapacity: z.number().nullable().optional(), //정격용량
  customerId: z.number(), //거래처 ID
  customerName: z.string().nullable().optional(), //거래처명
  departmentName: z.string().nullable().optional(), //부서명
  storeDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), //입고일 (YYYY-MM-DD)
  expectedDeliveryDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), //납품예정일 (YYYY-MM-DD)
  lastRepairDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .nullable()
    .optional(), //최근수리일자 (YYYY-MM-DD)
  stockingReason: z.string().nullable().optional(), //입고 사유
  remark: z.string().nullable().optional(), //비고
});

export type ReceivingType = z.infer<typeof ReceivingSchema>;
