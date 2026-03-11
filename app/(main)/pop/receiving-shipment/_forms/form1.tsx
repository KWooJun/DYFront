"use client";

import { Control, UseFormSetValue, useController, useWatch } from "react-hook-form";
import { FormTable, FormRowController, FormInput } from "@/components/ui/form";
import DatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import { useEffect } from "react";

interface FormProps {
    control: Control<any>;
    setValue: UseFormSetValue<any>;
}

interface ItemInfoType {
    itemName: string;
    spec: string;
}

interface SpecType {
    spec: string;
}

interface FindUnitRes {
    unit: string;
}

function DateTimePicker({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ name, control });

    return (
        <div className="w-full">
            <DatePicker
                selected={field.value ? new Date(field.value) : null}
                onChange={(date) => {
                    field.onChange(date ? date.toISOString() : "");
                }}
                showTimeSelect
                timeFormat="HH:mm"
                timeIntervals={10}
                dateFormat="yyyy-MM-dd HH:mm"
                locale={ko}
                placeholderText="날짜 선택"
                popperPlacement="bottom-start"
                wrapperClassName="w-full"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
        </div>
    );
}

function StockInOutSelect({ control }: { control: Control<any> }) {
    const { field } = useController({ name: "stockInOut", control });
    return (
        <select
            {...field}
            value={field.value ?? ""}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            <option value="">선택</option>
            <option value="입고">입고</option>
            <option value="출고">출고</option>
        </select>
    );
}

function StockCategorySelect({ control, setValue }: { control: Control<any>; setValue: UseFormSetValue<any> }) {
    const { field } = useController({ name: "stockCategory", control });
    return (
        <select
            {...field}
            value={field.value ?? ""}
            onChange={(e) => {
                field.onChange(e.target.value);
                setValue("itemName", "");
                setValue("spec", "");
                setValue("stockUnit", "");
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
            <option value="">선택</option>
            <option value="원자재">원자재</option>
            <option value="부자재">부자재</option>
            <option value="기타자재">기타자재</option>
            <option value="완제품">완제품</option>
        </select>
    );
}

function ItemNameSelect({ control, setValue }: { control: Control<any>; setValue: UseFormSetValue<any> }) {
    const { field } = useController({ name: "itemName", control });
    const stockCategory = useWatch({ control, name: "stockCategory" });

    const { data: items } = useSWR<ItemInfoType[]>(
        stockCategory
            ? `/api/material/stock-management/stockCategory/${encodeURIComponent(stockCategory)}`
            : null,
        fetcher.get
    );

    const uniqueNames = Array.from(new Set(items?.map((i) => i.itemName) ?? []));

    return (
        <select
            {...field}
            value={field.value ?? ""}
            onChange={(e) => {
                field.onChange(e.target.value);
                setValue("spec", "");
                setValue("stockUnit", "");
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={!stockCategory}
        >
            <option value="">선택</option>
            {uniqueNames.map((name) => (
                <option key={name} value={name}>{name}</option>
            ))}
        </select>
    );
}

function SpecSelect({ control, setValue }: { control: Control<any>; setValue: UseFormSetValue<any> }) {
    const { field } = useController({ name: "spec", control });
    const selectedItemName = useWatch({ control, name: "itemName" });

    const { data: specs } = useSWR<SpecType[]>(
        selectedItemName
            ? `/api/pop/receiving-shipment/unit?itemName=${encodeURIComponent(selectedItemName)}`
            : null,
        fetcher.get
    );

    return (
        <select
            {...field}
            value={field.value ?? ""}
            onChange={(e) => {
                field.onChange(e.target.value);
                setValue("stockUnit", "");
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={!selectedItemName}
        >
            <option value="">선택</option>
            {specs?.map((s) => (
                <option key={s.spec} value={s.spec}>{s.spec}</option>
            ))}
        </select>
    );
}

function AutoUnit({ control, setValue }: { control: Control<any>; setValue: UseFormSetValue<any> }) {
    const itemName = useWatch({ control, name: "itemName" });
    const spec = useWatch({ control, name: "spec" });

    const { data } = useSWR<FindUnitRes>(
        itemName && spec
            ? `/api/pop/receiving-shipment/find?itemName=${encodeURIComponent(itemName)}&spec=${encodeURIComponent(spec)}`
            : null,
        fetcher.get
    );

    useEffect(() => {
        if (data?.unit) {
            setValue("stockUnit", data.unit);
        }
    }, [data]);

    return null;
}

export default function Form1({ control, setValue }: FormProps) {
    const stockCategory = useWatch({ control, name: "stockCategory" });
    const isRawMaterial = stockCategory === "원자재";

    return (
        <FormTable noForm>
            <AutoUnit control={control} setValue={setValue} />

            <FormRowController
                control={control}
                fields={[{ name: "stockInOut", label: "입고/출고", children: <StockInOutSelect control={control} /> }]}
            />
            <FormRowController
                control={control}
                fields={[{ name: "inoutDate", label: "입출고일자", children: <DateTimePicker name="inoutDate" control={control} /> }]}
            />
            <FormRowController
                control={control}
                fields={[{ name: "stockCategory", label: "자재구분", children: <StockCategorySelect control={control} setValue={setValue} /> }]}
            />
            {isRawMaterial && (
                <FormRowController
                    control={control}
                    fields={[{ name: "lotNumber", label: "LOT NO", children: <FormInput /> }]}
                />
            )}
            <FormRowController
                control={control}
                fields={[{ name: "itemName", label: "품명", children: <ItemNameSelect control={control} setValue={setValue} /> }]}
            />
            <FormRowController
                control={control}
                fields={[{ name: "spec", label: "규격", children: <SpecSelect control={control} setValue={setValue} /> }]}
            />
            {isRawMaterial && (
                <FormRowController
                    control={control}
                    fields={[{ name: "stockUnit", label: "단위", children: <FormInput disabled /> }]}
                />
            )}
            <FormRowController
                control={control}
                fields={[{ name: "quantity", label: "수량", children: <FormInput /> }]}
            />
            <FormRowController
                control={control}
                fields={[{ name: "unitAmount", label: "단가", children: <FormInput /> }]}
            />
            <FormRowController
                control={control}
                fields={[{ name: "note", label: "비고", children: <FormInput /> }]}
            />
        </FormTable>
    );
}