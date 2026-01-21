import z from "zod";

export const TreeDetailSchema = z.object({
  id: z.number().positive().optional(),
  commonGroup: z.string().min(1, ""),
  categoryId: z.number().positive().optional(),
  code: z.string().min(1, ""),
  codeName: z.string().min(1, ""),
  isActive: z.number(),
  remark: z.string().nullable().optional(),
});

export const TreeMasterSchema = z.object({
  id: z.number().positive().optional(),
  groupName: z.string().min(1, ""),
  details: z.array(TreeDetailSchema).optional(),
});

export type TreeMasterType = z.infer<typeof TreeMasterSchema>;
export type TreeDetailType = z.infer<typeof TreeDetailSchema>;
