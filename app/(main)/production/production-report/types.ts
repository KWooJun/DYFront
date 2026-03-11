import { z } from "zod";

export const ProductionReportSchema = z.object({
  stockItemId: z.coerce.number().optional(),
  workType: z.string().optional(),
  productName: z.string().optional(),
  width: z.coerce.number().optional(),
  depth: z.coerce.number().optional(),
  height: z.coerce.number().optional(),
  lotNumber: z.string().optional(),
  workStartDate: z.string().optional(),
  workEndDate: z.string().optional(),
  productionAmount: z.coerce.number().optional(),
  productionUnit: z.string().optional(),
  useAmount: z.coerce.number().optional(),
  useUnit: z.string().optional(),
  note: z.string().optional(),
  productionStatus: z.string().optional(),
  keepFileIds: z.array(z.number()).optional(),
});

export type ProductionReportType = z.infer<typeof ProductionReportSchema> & {
  id?: number;
  createdAt?: string;
  workSerialNumber?: string;
  contractorName?: string;
  userName?: string;
  planAmount?: number;
  unitAmount?: number;
  fileIds?: string | null;
  fileNames?: string | null;
  fileId?: number[];
  fileName?: string[];
};

export type PlanOption = {
  id: number;
  planSerialNumber: string | null;
  width: number;
  depth: number;
  height: number;
};

export type StockOption = {
  id: number;
  itemName: string;
  width: number;
  depth: number;
  height: number;
};

export type CommonOption = {
  id: number;
  categoryName: string;
};