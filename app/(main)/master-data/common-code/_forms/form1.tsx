"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import MySelect from "@/components/ui/input/mySelect";
import { useForm } from "react-hook-form";
import { TreeDetailSchema, TreeDetailType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { useParams } from "next/navigation";
import { useCommonCodePage } from "../commonCodePageContext";
import { useEffect } from "react";

export default function Form1() {
  const { validate } = useValidation();
  const { showSuccess, showError } = useAlert();
  const { selectedTree, setSelectedRow } = useCommonCodePage();
  const params = useParams();

  const { control, handleSubmit } = useForm<TreeDetailType>({
    defaultValues: {
      categoryId: selectedTree.masterId || 0,
      commonGroup: selectedTree.name || "",
      code: "",
      codeName: "",
      isActive: 1,
      remark: "",
    },
  });

  const onSubmit = async (data: TreeDetailType) => {
    try {
      if (!validate(TreeDetailSchema, data)) {
        return;
      }
      const result = await fetcher.post(
        `/api/master-data/common-code?categoryId=${params}`,
        data,
      );
      showSuccess("공통코드가 성공적으로 등록되었습니다.");
    } catch (error) {
      showError(
        error instanceof Error
          ? error.message
          : "공통코드 등록에 실패했습니다.",
      );
    }
  };

  return (
    <FormTable onSubmit={handleSubmit(onSubmit)}>
      <FormRowController
        control={control}
        fields={[
          {
            name: "commonGroup",
            label: "공통그룹",
            children: <FormInput disabled />,
          },
          {
            name: "categoryId",
            label: "공통그룹아이디",
            children: <FormInput disabled />,
            inputClassName: "hidden",
            labelClassName: "hidden",
          },
          {
            name: "code",
            label: "코드",
            children: <FormInput />,
          },
          {
            name: "codeName",
            label: "코드명",
            children: <FormInput />,
          },
        ]}
      />
      <FormRowController
        control={control}
        fields={[
          {
            name: "isActive",
            label: "사용여부",
            children: (
              <MySelect
                size="small"
                options={[
                  { label: "사용", value: 1 },
                  { label: "미사용", value: 0 },
                ]}
              />
            ),
          },
          {
            name: "remark",
            label: "비고",
            children: <FormInput />,
          },
        ]}
      />
    </FormTable>
  );
}
