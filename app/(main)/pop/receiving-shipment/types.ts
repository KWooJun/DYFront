import z from "zod";

export const inoutSchema = z.object({
    id: z.number().optional(),
    stockInOut: z.string().min(1, "입고/출고"),
    inoutDate: z.string().min(1, "날짜"),
    stockCategory: z.string().min(1, "자재구분"),
    lotNumber: z.string().optional(),
    itemName: z.string().min(1, "품명"),
    spec: z.string().min(1, "규격"),
    stockUnit: z.string().optional(),
    quantity: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number({ required_error: "수량" }).min(1, "수량").nullable().refine((val) => val !== null, "수량")
    ),
    unitAmount: z.preprocess(
        (val) => (val === "" || val === null || val === undefined ? null : Number(val)),
        z.number({ required_error: "단가" }).min(0, "단가").nullable().refine((val) => val !== null, "단가")
    ),
    unit: z.string().optional(),
    note: z.string().optional(),
});

export type InOutType = z.infer<typeof inoutSchema>;