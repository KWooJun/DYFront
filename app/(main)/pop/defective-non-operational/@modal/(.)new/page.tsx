"use client";

import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import MyModal from "@/components/ui/myModal";
import Form from "../../_forms/form1";
import MyButton from "@/components/ui/myButton";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { usePage } from "../../context";
import { useAlert } from "@/hooks/useAlert";
import { defectiveSchema, DefectiveType } from "../../types";

export default function NewModal() {
  const router = useRouter();
  const { setSelectedRow } = usePage();
  const { showSuccess, showError, showWarning } = useAlert();

  const { control, handleSubmit, setValue } = useForm<DefectiveType>({
    resolver: zodResolver(defectiveSchema),
    defaultValues: {
      machineId: undefined,
      failureDetail: "",
      failureStart: "",
      failureEnd: "",
      failureSolution: "",
      note: "",
    },
  });

  const handleClose = () => {
    router.back();
  };

  const onSubmit = async (data: DefectiveType) => {
    try {
      const submitData = { ...data };

      const result = await fetcher.post("/api/pop/defective-non-operational", submitData);
      console.log("불량/비가동 등록 성공:", result);
      setSelectedRow(result);

      await mutate("/api/pop/defective-non-operational");
      showSuccess("불량/비가동이 성공적으로 등록되었습니다");
      router.back();
    } catch (error) {
      console.error("불량/비가동 등록 오류:", error);
      showError(
          error instanceof Error ? error.message : "불량/비가동 등록에 실패했습니다."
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
      <MyModal isOpen={true} onClose={handleClose} title="불량/비가동 등록">
        <form onSubmit={handleSubmit(onSubmit, onError)}>
          <Form control={control} setValue={setValue} />
          <span className="flex justify-end mt-4">
                    <MyButton type="submit">저장</MyButton>
                </span>
        </form>
      </MyModal>
  );
}