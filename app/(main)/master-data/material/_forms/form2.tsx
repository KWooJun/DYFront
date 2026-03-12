"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { RawMaterialSchema, RawMaterialType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useRawMaterialPage } from "../rawMaterialPageContext";
import { useEffect } from "react";
import MySelect from "@/components/ui/input/mySelect";
import useSWR from "swr";


export default function Form2() {

    const { data: materialNameData } = useSWR<{ id: number; materialName: string }[]>(
        "/api/master-data/material/material-name",
        fetcher.get,
    );

    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow, setSelectedRow } = useRawMaterialPage();
    const router = useRouter();

    const { control, handleSubmit, reset } = useForm<RawMaterialType>({
        defaultValues: {
            contractorId: selectedRow?.contractorId ?? 0,
            category: selectedRow?.category ?? "",
            materialsName: selectedRow?.materialsName ?? "",
            width: selectedRow?.width ?? 0,
            depth: selectedRow?.depth ?? 0,
            height: selectedRow?.height ?? 0,
            unit: selectedRow?.unit ?? "",
            note: selectedRow?.note ?? "",
        },
    });

    useEffect(() => {
        reset({
            contractorId: selectedRow?.contractorId ?? 0,
            category: selectedRow?.category ?? "",
            materialsName: selectedRow?.materialsName ?? "",
            width: selectedRow?.width ?? 0,
            depth: selectedRow?.depth ?? 0,
            height: selectedRow?.height ?? 0,
            unit: selectedRow?.unit ?? "",
            note: selectedRow?.note ?? "",
        });
    }, [selectedRow, reset]);

    const onSubmit = async (data: RawMaterialType) => {
        try {
            if (!validate(RawMaterialSchema, data)) return;

            await fetcher.put("/api/master-data/material", {
                id: selectedRow?.id,
                contractorId: data.contractorId,
                category: data.category,
                materialsName: data.materialsName,
                width: data.width,
                depth: data.depth,
                height: data.height,
                unit: data.unit,
                note: data.note,
            });

            showSuccess("원자재가 성공적으로 수정되었습니다.");
            await mutate("/api/master-data/material");

            // 수정된 데이터로 selectedRow 업데이트
            setSelectedRow({
                ...selectedRow,
                category: data.category,
                materialsName: data.materialsName,
                width: data.width,
                depth: data.depth,
                height: data.height,
                unit: data.unit,
                note: data.note,
            });

            router.back();
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "원자재 수정에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "category",
                        label: "카테고리",
                        children: (
                            <MySelect
                                size="small"
                                options={[
                                    { label: "원자재", value: "원자재" },
                                    { label: "부자재", value: "부자재" },
                                    { label: "기타자재", value: "기타자재" },
                                ]}
                            />
                        ),
                    },
                    {
                        name: "materialsName",
                        label: "자재명",
                        children: (
                            <MySelect
                                size="small"
                                options={(materialNameData || []).map((m) => ({
                                    label: m.materialName,
                                    value: m.materialName,
                                }))}
                            />
                        ),
                    },
                    { name: "width", label: "가로", children: <FormInput type="number" /> },
                    { name: "depth", label: "세로", children: <FormInput type="number" /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "height", label: "두께", children: <FormInput type="number" /> },
                    { name: "unit", label: "단위", children: <FormInput /> },
                    { name: "note", label: "비고", children: <FormInput /> },
                ]}
            />
        </FormTable>
    );
}