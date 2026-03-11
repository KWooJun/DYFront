"use client";

import { FormInput, FormRowController, FormTable } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { ProductionPlanSchema, ProductionPlanType } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useProductionPlanPage } from "../productionPlanPageContext";
import { useEffect, useState } from "react";
import useSWR from "swr";

interface PlanForm1Props {
    isEdit?: boolean;
}

interface ProductOption {
    productsId: number;
    productName: string;
    width: number;
    depth: number;
    height: number;
    contractorId: number | null;
}

interface DetailRow {
    id?: number;
    productsId: number;
    contractorId: number | null;
    productName: string;
    width: number;
    depth: number;
    height: number;
    planAmount: string;
    productionUnit: string;
    note: string;
}

export default function PlanForm1({ isEdit = false }: PlanForm1Props) {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedPlan, setSelectedPlan } = useProductionPlanPage();
    const router = useRouter();
    const [newFiles, setNewFiles] = useState<File[]>([]);
    const [keepFiles, setKeepFiles] = useState<{ id: number; name: string }[]>([]);
    const [detailRows, setDetailRows] = useState<DetailRow[]>([]);
    const [showProductSelect, setShowProductSelect] = useState(false);

    const { data: productOptions } = useSWR<ProductOption[]>(
        "/api/production/production-plan/detail/product",
        fetcher.get,
    );

    const { data: existingDetails } = useSWR<any[]>(
        isEdit && selectedPlan?.id
            ? `/api/production/production-plan/detail?productionPlanId=${selectedPlan.id}`
            : null,
        fetcher.get,
    );

    const { control, handleSubmit, reset } = useForm<ProductionPlanType>({
        defaultValues: {
            defYear: new Date().getFullYear(),
            defMonth: new Date().getMonth() + 1,
            planTitle: "",
            keepFileIds: [],
        },
    });

    useEffect(() => {
        if (isEdit && selectedPlan) {
            const fileIdArr = selectedPlan.fileIds
                ? selectedPlan.fileIds.toString().split(",").map(Number)
                : [];
            const fileNameArr = selectedPlan.fileNames
                ? selectedPlan.fileNames.toString().split(",")
                : [];
            reset({
                defYear: selectedPlan.defYear,
                defMonth: selectedPlan.defMonth,
                planTitle: selectedPlan.planTitle ?? "",
                keepFileIds: fileIdArr,
            });
            setKeepFiles(fileIdArr.map((id, idx) => ({
                id,
                name: fileNameArr[idx] ?? "",
            })));
        }
    }, [selectedPlan, isEdit, reset]);

    useEffect(() => {
        if (isEdit && existingDetails) {
            setDetailRows(existingDetails.map((d) => ({
                id: d.id,
                productsId: d.productsId ?? 0,
                contractorId: d.contractorId ?? null,
                productName: d.productName ?? "",
                width: d.width ?? 0,
                depth: d.depth ?? 0,
                height: d.height ?? 0,
                planAmount: String(d.planAmount ?? ""),
                productionUnit: d.productionUnit ?? "",
                note: d.note ?? "",
            })));
        }
    }, [isEdit, existingDetails]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setNewFiles((prev) => [...prev, ...files]);
    };

    const handleNewFileRemove = (idx: number) => {
        setNewFiles((prev) => prev.filter((_, i) => i !== idx));
    };

    const handleKeepFileRemove = (idx: number) => {
        setKeepFiles((prev) => prev.filter((_, i) => i !== idx));
    };

    const handleProductSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selected = productOptions?.find((p) => p.productsId === Number(e.target.value));
        if (!selected) return;
        setDetailRows((prev) => [...prev, {
            productsId: selected.productsId,
            contractorId: selected.contractorId,
            productName: selected.productName,
            width: selected.width,
            depth: selected.depth,
            height: selected.height,
            planAmount: "",
            productionUnit: "",
            note: "",
        }]);
        setShowProductSelect(false);
    };

    const handleDetailRowChange = (idx: number, field: keyof DetailRow, value: string) => {
        setDetailRows((prev) => prev.map((row, i) => i === idx ? { ...row, [field]: value } : row));
    };

    const handleDetailRowRemove = (idx: number) => {
        setDetailRows((prev) => prev.filter((_, i) => i !== idx));
    };

    const onSubmit = async (data: ProductionPlanType) => {
        try {
            if (!validate(ProductionPlanSchema, data)) return;

            const uploadedFileIds: number[] = [];
            for (const file of newFiles) {
                const formData = new FormData();
                formData.append("file", file);
                const res = await fetch("/api/production/production-plan/file", {
                    method: "POST",
                    credentials: "include",
                    body: formData,
                });
                if (!res.ok) throw new Error("파일 업로드 실패");
                const fileData = await res.json();
                uploadedFileIds.push(fileData.id);
            }

            const planRes = await fetcher.post<{ id: number }>("/api/production/production-plan", {
                id: isEdit ? selectedPlan?.id : undefined,
                userId: 0,
                defYear: data.defYear,
                defMonth: data.defMonth,
                planTitle: data.planTitle,
                fileIds: uploadedFileIds,
                keepFileIds: keepFiles.map((f) => f.id),
            });

            const planId = isEdit ? selectedPlan?.id : planRes?.id;

            if (!isEdit && planRes?.id) {
                setSelectedPlan({
                    id: planRes.id,
                    defYear: data.defYear,
                    defMonth: data.defMonth,
                    planTitle: data.planTitle,
                });
            }

            for (const row of detailRows) {
                await fetcher.post("/api/production/production-plan/detail", {
                    id: row.id,
                    productionPlanId: planId,
                    productsId: row.productsId,
                    contractorId: row.contractorId,
                    width: row.width,
                    depth: row.depth,
                    height: row.height,
                    planAmount: Number(row.planAmount),
                    productionUnit: row.productionUnit,
                    note: row.note,
                });
            }

            if (isEdit && selectedPlan) {
                setSelectedPlan({
                    ...selectedPlan,
                    defYear: data.defYear,
                    defMonth: data.defMonth,
                    planTitle: data.planTitle,
                });
            }

            showSuccess(isEdit ? "달계획이 수정되었습니다." : "달계획이 등록되었습니다.");
            mutate("/api/production/production-plan");
            if (planId) mutate(`/api/production/production-plan/detail?productionPlanId=${planId}`);
            router.back();
        } catch (error) {
            showError(error instanceof Error ? error.message : "저장에 실패했습니다.");
        }
    };

    return (
        <>
            <FormTable onSubmit={handleSubmit(onSubmit)}>
                <FormRowController
                    control={control}
                    fields={[
                        { name: "defYear", label: "연도", children: <FormInput type="number" /> },
                        { name: "defMonth", label: "월", children: <FormInput type="number" /> },
                        { name: "planTitle", label: "계획명", children: <FormInput /> },
                    ]}
                />
                <tr className="border-b border-gray-300">
                    <td className="w-24 p-2 border-r border-gray-300 bg-blue-100 text-gray-500 font-semibold">
                        파일 첨부
                    </td>
                    <td className="p-2" colSpan={5}>
                        <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500 text-white text-xs font-medium rounded cursor-pointer hover:bg-blue-600 transition-colors">
                            파일 선택
                            <input
                                type="file"
                                multiple
                                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xlsx,.xls"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>
                        {keepFiles.length > 0 && (
                            <div className="mt-2 flex flex-col gap-1">
                                {keepFiles.map((file, idx) => (
                                    <div key={file.id} className="flex items-center justify-between bg-green-50 border border-green-200 rounded px-2 py-1">
                                        <span className="text-xs text-green-700">📄 {file.name}</span>
                                        <button type="button" onClick={() => handleKeepFileRemove(idx)} className="text-red-500 hover:text-red-700 font-bold text-sm">×</button>
                                    </div>
                                ))}
                            </div>
                        )}
                        {newFiles.length > 0 && (
                            <div className="mt-2 flex flex-col gap-1">
                                {newFiles.map((file, idx) => (
                                    <div key={idx} className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded px-2 py-1">
                                        <span className="text-xs text-blue-700">{file.name}</span>
                                        <button type="button" onClick={() => handleNewFileRemove(idx)} className="text-red-500 hover:text-red-700 font-bold text-sm">×</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </td>
                </tr>
            </FormTable>

            {/* 일계획 독립 테이블 */}
            <div className="mt-4 border border-gray-200 rounded-lg overflow-hidden drop-shadow-sm">
                <table className="w-full border-collapse text-sm">
                    <thead>
                    <tr className="bg-blue-100 text-gray-600">
                        <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">제품명</th>
                        <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">규격</th>
                        <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">생산량</th>
                        <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">단위</th>
                        <th className="px-3 py-2 text-left font-semibold border-b border-gray-300">비고</th>
                        <th className="px-3 py-2 border-b border-gray-300 w-8"></th>
                    </tr>
                    </thead>
                    <tbody>
                    {detailRows.map((row, idx) => (
                        <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-3 py-1.5 text-gray-700">{row.productName}</td>
                            <td className="px-3 py-1.5 text-gray-500 text-xs">{row.width}*{row.depth}*{row.height}</td>
                            <td className="px-3 py-1.5">
                                <input
                                    type="number"
                                    placeholder="생산량"
                                    value={row.planAmount}
                                    onChange={(e) => handleDetailRowChange(idx, "planAmount", e.target.value)}
                                    className="border border-gray-300 rounded px-2 py-0.5 w-24 text-xs"
                                />
                            </td>
                            <td className="px-3 py-1.5">
                                <input
                                    type="text"
                                    placeholder="단위"
                                    value={row.productionUnit}
                                    onChange={(e) => handleDetailRowChange(idx, "productionUnit", e.target.value)}
                                    className="border border-gray-300 rounded px-2 py-0.5 w-16 text-xs"
                                />
                            </td>
                            <td className="px-3 py-1.5">
                                <input
                                    type="text"
                                    placeholder="비고"
                                    value={row.note}
                                    onChange={(e) => handleDetailRowChange(idx, "note", e.target.value)}
                                    className="border border-gray-300 rounded px-2 py-0.5 w-32 text-xs"
                                />
                            </td>
                            <td className="px-3 py-1.5 text-center">
                                <button
                                    type="button"
                                    onClick={() => handleDetailRowRemove(idx)}
                                    className="text-red-500 hover:text-red-700 font-bold"
                                >
                                    ×
                                </button>
                            </td>
                        </tr>
                    ))}
                    <tr>
                        <td colSpan={6} className="px-3 py-2">
                            {showProductSelect ? (
                                <div className="flex items-center gap-2">
                                    <select
                                        onChange={handleProductSelect}
                                        className="border border-gray-300 rounded px-2 py-1 text-sm"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>제품 선택</option>
                                        {(productOptions || []).map((p) => (
                                            <option key={p.productsId} value={p.productsId}>
                                                {p.productName} ({p.width}*{p.depth}*{p.height})
                                            </option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={() => setShowProductSelect(false)}
                                        className="px-3 py-1 bg-gray-300 text-gray-700 rounded text-xs hover:bg-gray-400"
                                    >
                                        취소
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    onClick={() => setShowProductSelect(true)}
                                    className="px-3 py-1 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                                >
                                    + 행 추가
                                </button>
                            )}
                        </td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
}