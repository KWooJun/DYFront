import z from "zod";

export const productSchema = z.object({
  id: z.number().positive().optional(),
  productName: z.string().optional(),
  customerName: z.string().optional(),
  departmentName: z.string().optional(),
  manufacturingCompany: z.string().optional(),
  manufacturingDate: z
    .number()
    .min(1000, "제조년도는 4자리 숫자여야 합니다")
    .max(9999, "제조년도는 4자리 숫자여야 합니다")
    .optional(),
  serialNumber: z.string().optional(),
  ratedCapacity: z
    .number()
    .min(0, "정격용량은 3자리 숫자여야 합니다")
    .max(999, "정격용량은 3자리 숫자여야 합니다")
    .optional(),
  ratedVoltage: z
    .number()
    .min(0, "정격용량은 4자리 숫자여야 합니다")
    .max(9999, "정격용량은 4자리 숫자여야 합니다")
    .optional(),
  ratedBattle: z
    .number()
    .min(0, "정격용량은 2자리 숫자여야 합니다")
    .max(99, "정격용량은 2자리 숫자여야 합니다")
    .optional(),
  insulationGrade: z
    .string()
    .length(1, "절연등급은 1글자여야 합니다")
    .optional(),
});

export type ProductType = z.infer<typeof productSchema>;
