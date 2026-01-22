import {
  FormInput,
  FormNumberInput,
  FormRowController,
  FormTable,
} from "@/components/ui/form";
import { useValidation } from "@/hooks/useValidation";
import { useForm } from "react-hook-form";
import { ReceivingSchema, ReceivingType } from "../types";
import "@/libs/date";
import { fetcher } from "@/libs/fetcher";
import { useAlert } from "@/hooks/useAlert";
import FormDateInput from "@/components/ui/form/FormDateInput";

export default function Form1() {
  const date = new Date();
  const { validate } = useValidation();
  const { showSuccess, showError } = useAlert();

  const { control, handleSubmit } = useForm<ReceivingType>({
    defaultValues: {
      productId: 0,
      storeDate: "",
      expectedDeliveryDate: "",
      stockingReason: "",
      storeDivision: "",
      testDate: "",
      managerId: 0,
    },
  });

  const onSubmit = async (data: ReceivingType) => {
    try {
      if (!validate(ReceivingSchema, data)) return;
      await fetcher.post(`/api/receiving/register`, data);
      showSuccess("입고정보가 성공적으로 등록되었습니다.");
    } catch (error) {
      showError(
        error instanceof Error
          ? error.message
          : "입고정보 등록에 실패했습니다.",
      );
    }
  };

  return (
    <FormTable onSubmit={handleSubmit(onSubmit)}>
      <FormRowController
        control={control}
        fields={[
          {
            name: "productId",
            label: "제품명",
            children: <FormNumberInput />,
          },
          {
            name: "storeDate",
            label: "입고일",
            children: <FormDateInput />,
          },
          {
            name: "expectedDeliveryDate",
            label: "납품예정일",
            children: <FormDateInput />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "stockingReason",
            label: "입고 사유",
            children: <FormInput />,
          },
          {
            name: "storeDivision",
            label: "입고분류",
            children: <FormInput />,
          },
          {
            name: "testDate",
            label: "검사일",
            children: <FormDateInput />,
          },
        ]}
      />

      <FormRowController
        control={control}
        fields={[
          {
            name: "managerId",
            label: "담당자",
            children: <FormNumberInput />,
          },
        ]}
      />
    </FormTable>
  );
}
