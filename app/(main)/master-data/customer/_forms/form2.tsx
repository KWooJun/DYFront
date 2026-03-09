"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useForm } from "react-hook-form";
import { CustomerSchema, CustomerType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useCustomerPage } from "../customerPageContext";
import { useEffect } from "react";

export default function Form2() {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedRow } = useCustomerPage();
    const router = useRouter();

    const { control, handleSubmit, reset } = useForm<CustomerType>({
        defaultValues: {
            category: selectedRow?.category ?? "",
            code: selectedRow?.code ?? 0,
            contractorName: selectedRow?.contractorName ?? "",
            bossName: selectedRow?.bossName ?? "",
            phone: selectedRow?.phone ?? "",
            fax: selectedRow?.fax ?? "",
            address: selectedRow?.address ?? "",
            categoryBusiness: selectedRow?.categoryBusiness ?? "",
            note: selectedRow?.note ?? "",
        },
    });

    useEffect(() => {
        reset({
            category: selectedRow?.category ?? "",
            code: selectedRow?.code ?? 0,
            contractorName: selectedRow?.contractorName ?? "",
            bossName: selectedRow?.bossName ?? "",
            phone: selectedRow?.phone ?? "",
            fax: selectedRow?.fax ?? "",
            address: selectedRow?.address ?? "",
            categoryBusiness: selectedRow?.categoryBusiness ?? "",
            note: selectedRow?.note ?? "",
        });
    }, [selectedRow, reset]);

    const onSubmit = async (data: CustomerType) => {
        try {
            if (!validate(CustomerSchema, data)) return;

            await fetcher.put("/api/master-data/customer", {
                id: selectedRow?.id,
                category: data.category,
                code: data.code,
                contractorName: data.contractorName,
                bossName: data.bossName,
                phone: data.phone,
                fax: data.fax,
                address: data.address,
                categoryBusiness: data.categoryBusiness,
                note: data.note,
            });

            showSuccess("거래처가 성공적으로 수정되었습니다.");
            mutate("/api/master-data/customer");
            router.back();
        } catch (error) {
            showError(
                error instanceof Error ? error.message : "거래처 수정에 실패했습니다.",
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
                        label: "구분",
                        children: (
                            <MySelect
                                size="small"
                                options={[
                                    { label: "매입처", value: "매입처" },
                                    { label: "매출처", value: "매출처" },
                                ]}
                            />
                        ),
                    },
                    { name: "contractorName", label: "거래처명", children: <FormInput /> },
                    { name: "categoryBusiness", label: "업종", children: <FormInput /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "code", label: "사업자번호", children: <FormInput type="number" /> },
                    { name: "bossName", label: "대표자명", children: <FormInput /> },
                    { name: "phone", label: "전화번호", children: <FormInput /> },
                ]}
            />
            <FormRowController
                control={control}
                fields={[
                    { name: "fax", label: "팩스", children: <FormInput /> },
                    { name: "address", label: "주소", children: <FormInput /> },
                    { name: "note", label: "비고", children: <FormInput /> },
                ]}
            />
        </FormTable>
    );
}