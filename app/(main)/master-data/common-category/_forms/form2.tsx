"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useForm } from "react-hook-form";
import { CommonCategorySchema, CommonCategoryType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { useCommonCategoryPage } from "../commonCategoryPageContext";
import { mutate } from "swr";
import { useEffect } from "react";
import { useRouter } from "next/navigation"

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useCommonCategoryPage();

    const { control, handleSubmit, reset } = useForm<CommonCategoryType>({
        defaultValues: {
            categoryName: selectedRow?.categoryName ?? "",
            isUsed: selectedRow?.isUsed ?? 0,
        },
    });

    useEffect(() => {
        reset({
            categoryName: selectedRow?.categoryName ?? "",
            isUsed: selectedRow?.isUsed ?? 0,
        });
    }, [selectedRow, reset]);

    const router = useRouter();

    const onSubmit = async (data: CommonCategoryType) => {
        try {
            if (!validate(CommonCategorySchema, data)) return;

            await fetcher.put(`/api/master-data/common-category`, {
                id: selectedRow?.id,
                categoryName: data.categoryName,
                isUsed: data.isUsed,
            });

            showSuccess("카테고리가 성공적으로 수정되었습니다.");
            mutate("/api/master-data/common-category");
            router.back(); // 추가
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "카테고리 수정에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <FormRowController
                control={control}
                fields={[
                    {
                        name: "categoryName",
                        label: "카테고리명",
                        children: <FormInput />,
                    },
                    {
                        name: "isUsed",
                        label: "사용여부",
                        children: (
                            <MySelect
                                size="small"
                                options={[
                                    { label: "사용", value: 0 },
                                    { label: "미사용", value: 1 },
                                ]}
                            />
                        ),
                    },
                ]}
            />
        </FormTable>
    );
}