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
import { analysisSchema, AnalysisType } from "../../../types";

export default function EditModal() {
    const router = useRouter();
    const { selectedRow, setSelectedRow } = usePage();
    const { showSuccess, showError, showWarning } = useAlert();

    const { control, handleSubmit, setValue } = useForm<AnalysisType>({
        resolver: zodResolver(analysisSchema),
        defaultValues: {
            id: selectedRow.id || 0,
            noteId: selectedRow.noteId || 0,
            note: selectedRow.note || "",
        },
    });

    const handleClose = () => {
        router.back();
    };

    const onSubmit = async (data: AnalysisType) => {
        try {
            const result = await fetcher.post("/api/production/production-analysis", data);
            console.log("비고 수정 성공:", result);
            setSelectedRow(result);

            await mutate(`/api/production/production-analysis/${selectedRow.id}`, undefined, { revalidate: true });
            await mutate("/api/production/production-analysis", undefined, { revalidate: true });
            showSuccess("비고가 성공적으로 등록되었습니다");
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