"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useForm } from "react-hook-form";
import { ProductSchema, ProductType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useProductPage } from "../productPageContext";
import { useEffect } from "react";
import useSWR from "swr";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useProductPage();
    const router = useRouter();

    const { data: materialsData } = useSWR<{ id: number; materialsName: string }[]>(
        "/api/master-data/product/materials-name",
        fetcher.get,
    );

    const { data: categoryData } = useSWR<{ id: number; categoryName: string }[]>(
        "/api/master-data/product/category-name",
        fetcher.get,
    );

    const { control, handleSubmit, reset } = useForm<ProductType>({
        defaultValues: {
            commonCategoryId: 0,
            materialsId: 0,
            productName: "",
            width: 0,
            depth: 0,
            height: 0,
            unit: "",
            weight: null,
            note: "",
        },
    });

    useEffect(() => {
        if (!categoryData || !materialsData) return;

        const defaultCategoryId = categoryData.find(
            (c) => c.categoryName === selectedRow?.categoryName
        )?.id ?? 0;

        const defaultMaterialsId = materialsData.find(
            (m) => m.materialsName === selectedRow?.materialsName
        )?.id ?? 0;

        reset({
            commonCategoryId: defaultCategoryId,
            materialsId: defaultMaterialsId,
            productName: selectedRow?.productName ?? "",
            width: selectedRow?.width ?? 0,
            depth: selectedRow?.depth ?? 0,
            height: selectedRow?.height ?? 0,
            unit: selectedRow?.unit ?? "",
            weight: selectedRow?.weight ?? null,  // 여기서 가져옴
            note: selectedRow?.note ?? "",
        });
    }, [selectedRow, reset, categoryData, materialsData]);

    const onSubmit = async (data: ProductType) => {
        try {
            if (!validate(ProductSchema, data)) return;

            await fetcher.put("/api/master-data/product", {
                id: selectedRow?.id,
                commonCategoryId: data.commonCategoryId,
                width: data.width,
                depth: data.depth,
                height: data.height,
                materialsId: data.materialsId,
                productName: data.productName,
                unit: data.unit,
                weight: data.weight,
                note: data.note,
            });

            showSuccess("제품이 성공적으로 수정되었습니다.");
            mutate("/api/master-data/product");
            router.back();
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "제품 수정에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "commonCategoryId",
                        label: "품목",
                        children: (
                            <MySelect
                                size="small"
                                options={(categoryData || []).map((c) => ({
                                    label: c.categoryName,
                                    value: c.id,
                                }))}
                            />
                        ),
                    },
                    {
                        name: "productName",
                        label: "품명",
                        children: <FormInput />,
                    },
                    { name: "unit", label: "규격단위", children: <FormInput /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "width", label: "가로", children: <FormInput type="number" /> },
                    { name: "depth", label: "세로", children: <FormInput type="number" /> },
                    { name: "height", label: "두께", children: <FormInput type="number" /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "weight", label: "무게", children: <FormInput type="number" /> },
                    {
                        name: "materialsId",
                        label: "원자재",
                        children: (
                            <MySelect
                                size="small"
                                options={(materialsData || []).map((m) => ({
                                    label: m.materialsName,
                                    value: m.id,
                                }))}
                            />
                        ),
                    },
                    {
                        name: "note",
                        label: "비고",
                        children: <FormInput />,
                    },
                ]}
            />
        </FormTable>
    );
}