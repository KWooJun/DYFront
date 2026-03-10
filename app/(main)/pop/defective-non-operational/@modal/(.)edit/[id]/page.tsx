"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { usePage } from "../../../context";
import { useAlert } from "@/hooks/useAlert";
import { defectiveSchema, DefectiveType } from "../../../types";

export default function EditModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = usePage();
    const { showSuccess, showError, showWarning } = useAlert();

    const { control, handleSubmit, setValue } = useForm<DefectiveType>({
        resolver: zodResolver(defectiveSchema),
        // EditModal.tsx - defaultValues 부분만 수정
        defaultValues: {
            id: selectedRow.id || 0,
            machineId: selectedRow.machineId || undefined,
            machineName: selectedRow.machineName || "",
            failureDetail: selectedRow.failureDetail || "",
            failureStart: selectedRow.failureStart
                ? new Date(selectedRow.failureStart.replace(" ", "T")).toISOString()
                : "",
            failureEnd: selectedRow.failureEnd
                ? new Date(selectedRow.failureEnd.replace(" ", "T")).toISOString()
                : "",
            failureSolution: selectedRow.failureSolution || "",
            note: selectedRow.note || "",
        },
    });

    console.log("selectedRow:", selectedRow);

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: DefectiveType) => {
        try {
            const submitData = { ...data };

            const result = await fetcher.post("/api/pop/defective-non-operational", submitData);
            console.log("불량/비가동 수정 성공:", result);
            setSelectedRow(result);

            await mutate("/api/pop/defective-non-operational");
            showSuccess("불량/비가동이 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("불량/비가동 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "불량/비가동 수정에 실패했습니다."
            );
        }
    };

    const onError = (formErrors: any) => {
        const messages = Object.values(formErrors)
            .map((err: any) => err.message)
            .filter(Boolean)
            .join(", ");
        if (messages) {
            showWarning(`${messages}(을)를 확인해주세요`);
        }
    };

    return (
        <MyModal isOpen={true} onClose={handleClose} title="불량/비가동 수정">
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Form2 control={control} setValue={setValue} />
                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}