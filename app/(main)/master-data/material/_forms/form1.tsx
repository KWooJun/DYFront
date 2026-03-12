"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useForm } from "react-hook-form";
import { RawMaterialSchema, RawMaterialType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import useSWR from "swr";

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const router = useRouter();

    const { data: materialNameData } = useSWR<{ id: number; materialName: string }[]>(
        "/api/master-data/material/material-name",
        fetcher.get,
    );

    const { control, handleSubmit } = useForm<RawMaterialType>({
        defaultValues: {
            contractorId: 0,
            category: "",
            materialsName: "",
            width: 0,
            depth: 0,
            height: 0,
            unit: "",
            note: "",
            createdAt: "",
        },
    });

    const onSubmit = async (data: RawMaterialType) => {
        try {
            if (!validate(RawMaterialSchema, data)) return;

            await fetcher.post("/api/master-data/material", {
                contractorId: data.contractorId,
                category: data.category,
                materialsName: data.materialsName,
                width: data.width,
                depth: data.depth,
                height: data.height,
                unit: data.unit,
                note: data.note,
                createdAt: data.createdAt,
            });

            showSuccess("원자재가 성공적으로 등록되었습니다.");
            mutate("/api/master-data/material");
            router.back();
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "원자재 등록에 실패했습니다.",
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