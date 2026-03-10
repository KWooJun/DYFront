"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import Form3 from "../../../_forms/form3";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { usePage } from "../../../context";
import { useAlert } from "@/hooks/useAlert";
import { machineSchema, MachineType } from "../../../types";

export default function EditModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = usePage();
    const { showSuccess, showError, showWarning } = useAlert();
    const pendingFilesRef = useRef<Map<number, File>>(new Map());

    const { control, handleSubmit, setValue } = useForm<MachineType>({
        resolver: zodResolver(machineSchema),
        defaultValues: {
            id: selectedRow.id || 0,
            note: selectedRow.note || "",
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: MachineType) => {
        try {
            const submitData = { ...data };

            const result = await fetcher.put("/api/facility/facility-registration", submitData);
            console.log("비고 수정 성공:", result);
            setSelectedRow(result);

            await mutate("/api/facility/facility-registration");
            showSuccess("비고가 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("비고 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "비고 수정에 실패했습니다."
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
        <MyModal isOpen={true} onClose={handleClose} title="비고 수정">
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Form2 control={control} setValue={setValue} />
                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}