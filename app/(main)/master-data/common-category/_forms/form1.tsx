"use client";

import { FormFieldController, FormInput, FormTable } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { CommonCategorySchema, CommonCategoryType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useCommonCategoryPage } from "../commonCategoryPageContext";
import useSWR from "swr";
import { useRouter } from "next/navigation"

export default function Form1() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useCommonCategoryPage();

    const { data } = useSWR<CommonCategoryType[]>(
        "/api/master-data/common-category",
        fetcher.get,
    );

    const parentId = selectedRow?.parentId ?? selectedRow?.id ?? 0;
    const parentName = (data || []).find((item) => item.id === parentId)?.categoryName ?? "";

    const { control, handleSubmit, reset } = useForm<CommonCategoryType>({
        defaultValues: {
            parentId,
            categoryName: "",
        },
    });

    const router = useRouter();

    const onSubmit = async (data: CommonCategoryType) => {
        try {
            if (!validate(CommonCategorySchema, data)) return;

            await fetcher.post("/api/master-data/common-category", {
                parentId,
                categoryName: data.categoryName,
            });

            showSuccess("카테고리가 성공적으로 등록되었습니다.");
            mutate("/api/master-data/common-category");
            router.back(); // 추가
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "카테고리 등록에 실패했습니다.",
            );
        }
    };

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>
            <tr className="border-b border-gray-300">
                <td className="w-24 p-2 border-r border-gray-300 bg-blue-100 text-gray-500 font-semibold">
                    상위 카테고리
                </td>
                <td className="w-36 border-r border-gray-300 p-1">
                    <input
                        className="w-full px-2 py-1 bg-gray-200 border border-gray-300 rounded"
                        value={parentName}
                        disabled
                        readOnly
                    />
                </td>
                <FormFieldController
                    name="categoryName"
                    control={control}
                    label="카테고리명"
                >
                    <FormInput />
                </FormFieldController>
            </tr>
        </FormTable>
    );
}