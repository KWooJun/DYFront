"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { ProductionPlanDetailSchema, ProductionPlanDetailType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useProductionPlanPage } from "../productionPlanPageContext";
import { useEffect } from "react";

interface DetailForm1Props {
    isEdit?: boolean;
}

export default function DetailForm1({ isEdit = false }: DetailForm1Props) {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedPlan, selectedDetail } = useProductionPlanPage();
    const router = useRouter();

    const { control, handleSubmit, reset } = useForm<ProductionPlanDetailType>({
        defaultValues: {
            productionPlanId: selectedPlan?.id ?? 0,
            contractorId: selectedDetail?.contractorId ?? 0,
            productsId: selectedDetail?.productsId ?? 0,
            stockItemId: selectedDetail?.stockItemId ?? 0,
            planAmount: selectedDetail?.planAmount ?? 0,
            width: selectedDetail?.width ?? 0,
            depth: selectedDetail?.depth ?? 0,
            height: selectedDetail?.height ?? 0,
        },
    });

    useEffect(() => {
        reset({
            productionPlanId: selectedPlan?.id ?? 0,
            contractorId: selectedDetail?.contractorId ?? 0,
            productsId: selectedDetail?.productsId ?? 0,
            stockItemId: selectedDetail?.stockItemId ?? 0,
            planAmount: selectedDetail?.planAmount ?? 0,
            width: selectedDetail?.width ?? 0,
            depth: selectedDetail?.depth ?? 0,
            height: selectedDetail?.height ?? 0,
        });
    }, [selectedPlan, selectedDetail, reset]);

    const onSubmit = async (data: ProductionPlanDetailType) => {
        try {
            if (!validate(ProductionPlanDetailSchema, data)) return;

            await fetcher.post("/api/production/production-plan/detail", {
                id: isEdit ? selectedDetail?.id : undefined,
                productionPlanId: selectedPlan?.id,
                contractorId: data.contractorId,
                productsId: data.productsId,
                stockItemId: data.stockItemId,
                planAmount: data.planAmount,
                width: data.width,
                depth: data.depth,
                height: data.height,
            });

            showSuccess(isEdit ? "일계획이 수정되었습니다." : "일계획이 등록되었습니다.");
            mutate(`/api/production/production-plan/detail?productionPlanId=${selectedPlan?.id}`);
            router.back();
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "저장에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    { name: "contractorId", label: "거래처ID", children: <FormInput type="number" /> },
                    { name: "productsId", label: "제품ID", children: <FormInput type="number" /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "stockItemId", label: "재고ID", children: <FormInput type="number" /> },
                    { name: "planAmount", label: "계획수량", children: <FormInput type="number" /> },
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
        </FormTable>
    );
}