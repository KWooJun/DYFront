import z from "zod";

export const inoutSchema = z.object({
    id: z.number().optional(),
    stockInOut: z.preprocess((val) => val ?? "", z.string().min(1, "입고/출고")),
    inoutDate: z.preprocess((val) => val ?? "", z.string().min(1, "날짜")),
    stockCategory: z.string().optional(),
    lotNumber: z.string().optional(),
    itemName: z.preprocess((val) => val ?? "", z.string().min(1, "품명")),
    spec: z.preprocess((val) => val ?? "", z.string().min(1, "규격")),
    stockUnit: z.string().optional(),
    quantity: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number().nullable().refine((val) => val !== null, "수량").refine((val) => val! >= 1, "수량")
    ),
    unitAmount: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number().nullable().refine((val) => val !== null, "단가").refine((val) => val! >= 0, "단가")
    ),
    unit: z.string().optional(),
    note: z.string().optional(),
    stockItemId: z.number().optional(),
});

export type InOutType = z.infer<typeof inoutSchema>;