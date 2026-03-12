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
import { qualityAnalysisSchema, QualityAnalysisType } from "../../../types";

export default function EditModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow, selectedMachine } = usePage();
    const { showSuccess, showError, showWarning } = useAlert();

    const { control, handleSubmit, setValue } = useForm<QualityAnalysisType>({
        resolver: zodResolver(qualityAnalysisSchema),
        defaultValues: {
            id: selectedRow.id || 0,
            testSerialNumber: selectedRow.testSerialNumber || "",
            analysisDate: selectedRow.analysisDate || "",
            workSerialNumber: selectedRow.workSerialNumber || "",
            productName: selectedRow.productName || "",
            spec: selectedRow.spec || "",
            width: selectedRow.width || undefined,
            depth: selectedRow.depth || undefined,
            height: selectedRow.height || undefined,
            productionUnit: selectedRow.productionUnit || "",
            userName: selectedRow.userName || "",
            inspectionTemperature: selectedRow.inspectionTemperature || 0,
            inspectionPressure: selectedRow.inspectionPressure || 0,
            inspectionWeight: selectedRow.inspectionWeight || 0,
            inspectionVisual: selectedRow.inspectionVisual || "",
            analysisResults: selectedRow.analysisResults || "",
            analysisNote: selectedRow.analysisNote || "",
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: QualityAnalysisType) => {
        try {
            const result = await fetcher.post("/api/quality/quality-inspection", data);
            console.log("품질검사 수정 성공:", result);
            setSelectedRow(result);

            await mutate(`/api/quality/quality-inspection`);
            showSuccess("품질검사가 성공적으로 수정되었습니다");
            router.back();
        } catch (error) {
            console.error("품질검사 수정 오류:", error);
            showError(
                error instanceof Error ? error.message : "품질검사 수정에 실패했습니다."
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
        <MyModal isOpen={true} onClose={handleClose} title="품질검사 수정">
            <form onSubmit={handleSubmit(onSubmit, onError)}>
                <Form2 control={control} setValue={setValue} />
                <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
            </form>
        </MyModal>
    );
}