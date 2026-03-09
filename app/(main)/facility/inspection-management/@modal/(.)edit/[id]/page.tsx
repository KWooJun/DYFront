"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form2 from "../../../_forms/form2";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { usePage } from "../../../context";
import { useAlert } from "@/hooks/useAlert";
import { machineInspectionSchema, MachineInspectionType } from "../../../types";

export default function EditModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow, selectedMachine } = usePage();
    const { showSuccess, showError, showWarning } = useAlert();

    const { control, handleSubmit, setValue } = useForm<MachineInspectionType>({
        resolver: zodResolver(machineInspectionSchema),
        defaultValues: {
            id: selectedRow.id || 0,
            machineId: selectedRow.machineId || 0,
            machineName: selectedRow.machineName || "",
            inspectionAt: selectedRow.inspectionAt || "",
            inspectionCategory: selectedRow.inspectionCategory || "",
            inspectionDetail: selectedRow.inspectionDetail || "",
            inspectionResult: selectedRow.inspectionResult || "",
            specialNote: selectedRow.specialNote || "",
            userName: selectedRow.userName || "",
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: MachineInspectionType) => {
        try {
            const result = await fetcher.post("/api/facility/inspection-management", data);
            console.log("점검관리 수정 성공:", result);
            setSelectedRow(result);

            await mutate(`/api/facility/inspection-management/${selectedMachine?.machineId}`);
            showSuccess("점검관리가 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("점검관리 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "점검관리 수정에 실패했습니다."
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
        <MyModal isOpen={true} onClose={handleClose} title="점검관리 수정">
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Form2 control={control} setValue={setValue} />
                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}