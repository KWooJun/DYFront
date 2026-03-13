"use client";

import { FormInput, FormTable } from "@/components/ui/form";
import { useForm, Controller } from "react-hook-form";
import { ProductionReportSchema, ProductionReportType, PlanOption, StockOption, CommonOption } from "../types";
import { useValidation } from "@/hooks/useValidation";
import { useAlert } from "@/hooks/useAlert";
import { fetcher } from "@/libs/fetcher";
import { mutate } from "swr";
import { useRouter } from "next/navigation";
import { useProductionReportPage } from "../productionReportPageContext";
import { useEffect, useState } from "react";
import useSWR from "swr";
// 상단 import 추가
import DatePicker from "react-datepicker";
import { ko } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import { useController } from "react-hook-form";

// DateTimePicker 컴포넌트 추가 (Form1에서 그대로 가져오기)
function DateTimePicker({ name, control }: { name: string; control: Control<any> }) {
    const { field } = useController({ name, control });

    return (
        <div className="w-full">
            <DatePicker
                selected={field.value ? new Date(field.value) : null}
                onChange={(date) => {
                    field.onChange(date ? date.toISOString() : "");
                }}
                showTimeSelect
                timeFormat="HH:mm"
                timeIntervals={10}
                dateFormat="yyyy-MM-dd HH:mm"
                locale={ko}
                placeholderText="날짜 선택"
                popperPlacement="bottom-start"
                wrapperClassName="w-full"
                className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:outline-orange-400"
            />
        </div>
    );
}

interface ReportForm1Props {
    isEdit?: boolean;
}

const STATUS_OPTIONS = ["작업중", "완료"];

export default function ReportForm1({ isEdit = false }: ReportForm1Props) {
    const { validate } = useValidation();
    const { showSuccess, showError } = useAlert();
    const { selectedReport } = useProductionReportPage();
    const router = useRouter();
    const [newFiles, setNewFiles] = useState<File[]>([]);
    const [keepFiles, setKeepFiles] = useState<{ id: number; name: string }[]>([]);
    const [selectedStatus, setSelectedStatus] = useState<string>("");
    const [selectedWorkType, setSelectedWorkType] = useState<string>("");
    const [selectedStockItemId, setSelectedStockItemId] = useState<string>("");
    const [selectedLotNumber, setSelectedLotNumber] = useState<string>("");
    const [planId, setPlanId] = useState<number | undefined>(undefined);

    const { data: planOptions } = useSWR<PlanOption[]>(
        "/api/production/production-report/plan-list",
        fetcher.get,
    );

    const { data: stockOptions } = useSWR<StockOption[]>(
        "/api/production/production-report/stock",
        fetcher.get,
    );

    const { data: commonOptions } = useSWR<CommonOption[]>(
        "/api/production/production-report/common",
        fetcher.get,
    );

    const { control, handleSubmit, reset, setValue } = useForm<ProductionReportType>({
        defaultValues: {
            stockItemId: undefined,
            workType: "",
            productName: "",
            width: undefined,
            depth: undefined,
            height: undefined,
            lotNumber: "",
            workStartDate: "",
            workEndDate: "",
            productionAmount: undefined,
            productionUnit: "",
            useAmount: undefined,
            useUnit: "",
            note: "",
            productionStatus: "",
            keepFileIds: [],
        },
    });

    useEffect(() => {
        if (!isEdit || !selectedReport || !stockOptions || !commonOptions) return;

        const fileIdArr = selectedReport.fileIds
            ? selectedReport.fileIds.toString().split(",").map(Number)
            : [];
        const fileNameArr = selectedReport.fileNames
            ? selectedReport.fileNames.toString().split(",")
            : [];

        reset({
            workType: selectedReport.workType ?? "",
            productName: selectedReport.productName ?? "",
            width: selectedReport.width,
            depth: selectedReport.depth,
            height: selectedReport.height,
            lotNumber: selectedReport.lotNumber ?? "",
            workStartDate: selectedReport.workStartDate
                ? selectedReport.workStartDate.replace(" ", "T").slice(0, 16)
                : "",
            workEndDate: selectedReport.workEndDate
                ? selectedReport.workEndDate.replace(" ", "T").slice(0, 16)
                : "",
            productionAmount: selectedReport.productionAmount,
            productionUnit: selectedReport.productionUnit ?? "",
            useAmount: selectedReport.useAmount,
            useUnit: selectedReport.useUnit ?? "",
            note: selectedReport.note ?? "",
            productionStatus: selectedReport.productionStatus ?? "",
            keepFileIds: fileIdArr,
        });

        setSelectedStatus(selectedReport.productionStatus ?? "");
        setSelectedWorkType(selectedReport.workType ?? "");
        setSelectedStockItemId(String(selectedReport.stockItemId ?? ""));
        setSelectedLotNumber(selectedReport.lotNumber ?? "");
        setKeepFiles(fileIdArr.map((id, idx) => ({
            id,
            name: fileNameArr[idx] ?? "",
        })));

    }, [isEdit, selectedReport, stockOptions, commonOptions]);

    const handlePlanSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selected = planOptions?.find((p) => p.id === Number(e.target.value));
        if (!selected) return;
        setPlanId(selected.id);
        setValue("width", selected.width);
        setValue("depth", selected.depth);
        setValue("height", selected.height);
    };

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

    const onSubmit = async (data: ProductionReportType) => {
        try {
            if (!validate(ProductionReportSchema, data)) return;

            if (!isEdit && !planId) {
                showError("계획번호를 선택해주세요.");
                return;
            }

            const uploadedFileIds: number[] = [];
            for (const file of newFiles) {
                const formData = new FormData();
                formData.append("file", file);
                const res = await fetch("/api/production/production-report/file", {
                    method: "POST",
                    credentials: "include",
                    body: formData,
                });
                if (!res.ok) throw new Error("파일 업로드 실패");
                const fileData = await res.json();
                uploadedFileIds.push(fileData.id);
            }

            await fetcher.put("/api/production/production-report", {
                id: isEdit ? selectedReport?.id : planId,
                stockItemId: selectedStockItemId ? Number(selectedStockItemId) : undefined,
                workType: selectedWorkType,
                productName: data.productName,
                width: data.width,
                depth: data.depth,
                height: data.height,
                lotNumber: selectedLotNumber,
                workStartDate: data.workStartDate,
                workEndDate: data.workEndDate,
                productionAmount: data.productionAmount,
                productionUnit: data.productionUnit,
                useAmount: data.useAmount,
                useUnit: data.useUnit,
                note: data.note,
                productionStatus: selectedStatus,
                fileIds: uploadedFileIds,
                keepFileIds: keepFiles.map((f) => f.id),
            });

            showSuccess(isEdit ? "생산일보가 수정되었습니다." : "생산일보가 등록되었습니다.");
            mutate("/api/production/production-report");
            router.back();
        } catch (error) {
            showError(error instanceof Error ? error.message : "저장에 실패했습니다.");
        }
    };

    const tdLabel = "h-10 w-24 p-2 border-r border-gray-300 bg-blue-100 text-gray-500 font-semibold text-sm";
    const tdValue = "h-10 p-2 border-r border-gray-300";
    const tdValueLast = "h-10 p-2";
    const tdLabelReadOnly = "h-10 w-24 p-2 border-r border-gray-300 bg-gray-100 text-gray-500 font-semibold text-sm";

    return (
        <FormTable onSubmit={handleSubmit(onSubmit)}>

            {/* 계획번호 / 작업유형 / LOT번호 */}
            <tr className="border-b border-gray-300">
                {!isEdit && (
                    <>
                        <td className={tdLabel}>계획번호</td>
                        <td className={tdValue}>
                            <select
                                onChange={handlePlanSelect}
                                defaultValue=""
                                className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
                            >
                                <option value="" disabled>계획번호 선택</option>
                                {(planOptions || []).filter((p) => p.planSerialNumber).map((p) => (
                                    <option key={p.id} value={p.id}>{p.planSerialNumber}</option>
                                ))}
                            </select>
                        </td>
                    </>
                )}
                <td className={tdLabel}>작업유형</td>
                <td className={tdValue}>
                    <select
                        value={selectedWorkType}
                        onChange={(e) => {
                            setSelectedWorkType(e.target.value);
                            setValue("workType", e.target.value);
                        }}
                        className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
                    >
                        <option value="" disabled>작업유형 선택</option>
                        {(commonOptions || []).map((c) => (
                            <option key={c.id} value={c.categoryName}>{c.categoryName}</option>
                        ))}
                    </select>
                </td>
                <td className={tdLabel}>LOT번호</td>
                <td className={tdValueLast}>
                    <input
                        value={selectedLotNumber}
                        onChange={(e) => {
                            setSelectedLotNumber(e.target.value);
                            setValue("lotNumber", e.target.value);
                        }}
                        className="border border-gray-300 rounded px-2 py-1 text-sm w-full h-8 bg-gray-50 focus:outline-orange-400"
                    />
                </td>
            </tr>

            {/* 가로 / 세로 / 높이 */}
            <tr className="border-b border-gray-300">
                <td className={tdLabel}>가로</td>
                <td className={tdValue}>
                    <Controller control={control} name="width"
                                render={({ field }) => (
                                    <input {...field} type="number" readOnly
                                           className="border border-gray-300 rounded px-2 py-1 text-sm w-full h-8 bg-gray-200 cursor-not-allowed" />
                                )} />
                </td>
                <td className={tdLabel}>세로</td>
                <td className={tdValue}>
                    <Controller control={control} name="depth"
                                render={({ field }) => (
                                    <input {...field} type="number" readOnly
                                           className="border border-gray-300 rounded px-2 py-1 text-sm w-full h-8 bg-gray-200 cursor-not-allowed" />
                                )} />
                </td>
                <td className={tdLabel}>높이</td>
                <td className={tdValueLast}>
                    <Controller control={control} name="height"
                                render={({ field }) => (
                                    <input {...field} type="number" readOnly
                                           className="border border-gray-300 rounded px-2 py-1 text-sm w-full h-8 bg-gray-200 cursor-not-allowed" />
                                )} />
                </td>
            </tr>

            {/* 재고품목 / 투입량 / 투입량 단위 */}
            <tr className="border-b border-gray-300">
                {!isEdit && (
                    <>
                        <td className={tdLabel}>재고품목</td>
                        <td className={tdValue}>
                            <select
                                value={selectedStockItemId}
                                onChange={(e) => {
                                    setSelectedStockItemId(e.target.value);
                                    setValue("stockItemId", Number(e.target.value));
                                }}
                                className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
                            >
                                <option value="" disabled>재고품목 선택</option>
                                {(stockOptions || []).map((s) => (
                                    <option key={s.id} value={s.id}>{s.itemName} ({s.width}*{s.depth}*{s.height})</option>
                                ))}
                            </select>
                        </td>
                    </>
                )}
                <td className={tdLabel}>투입량</td>
                <td className={tdValue}>
                    <Controller control={control} name="productionAmount"
                                render={({ field }) => <FormInput type="number" {...field} />} />
                </td>
                <td className={tdLabel}>투입량 단위</td>
                <td className={tdValueLast}>
                    <Controller control={control} name="productionUnit"
                                render={({ field }) => <FormInput {...field} />} />
                </td>
            </tr>

            {/* 실제생산량 / 실제생산량 단위 / 진행상태 */}
            <tr className="border-b border-gray-300">
                <td className={tdLabel}>실제 생산량</td>
                <td className={tdValue}>
                    <Controller control={control} name="useAmount"
                                render={({ field }) => <FormInput type="number" {...field} />} />
                </td>
                <td className={tdLabel}>실제 생산량 단위</td>
                <td className={tdValue}>
                    <Controller control={control} name="useUnit"
                                render={({ field }) => <FormInput {...field} />} />
                </td>
                <td className={tdLabel}>진행상태</td>
                <td className={tdValueLast}>
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
                    >
                        <option value="" disabled>진행상태 선택</option>
                        {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </td>
            </tr>

            {/* 작업시작일 / 작업종료일 / 비고 */}
            <tr className="border-b border-gray-300">
                <td className={tdLabel}>작업시작일</td>
                <td className={tdValue}>
                    <DateTimePicker name="workStartDate" control={control} />
                </td>
                <td className={tdLabel}>작업종료일</td>
                <td className={tdValue}>
                    <DateTimePicker name="workEndDate" control={control} />
                </td>
                <td className={tdLabel}>비고</td>
                <td className={tdValueLast}>
                    <Controller control={control} name="note"
                                render={({ field }) => <FormInput {...field} />} />
                </td>
            </tr>

            {/* 파일 첨부 */}
            <tr className="border-b border-gray-300">
                <td className={tdLabel}>파일 첨부</td>
                <td className="p-2" colSpan={5}>
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500 text-white text-xs font-medium rounded cursor-pointer hover:bg-blue-600 transition-colors">
                        파일 선택
                        <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xlsx,.xls"
                               onChange={handleFileChange} className="hidden" />
                    </label>
                    {keepFiles.length > 0 && (
                        <div className="mt-2 flex flex-col gap-1">
                            {keepFiles.map((file, idx) => (
                                <div key={file.id} className="flex items-center justify-between bg-green-50 border border-green-200 rounded px-2 py-1">
                                    <span className="text-xs text-green-700">📄 {file.name}</span>
                                    <button type="button" onClick={() => handleKeepFileRemove(idx)}
                                            className="text-red-500 hover:text-red-700 font-bold text-sm">×</button>
                                </div>
                            ))}
                        </div>
                    )}
                    {newFiles.length > 0 && (
                        <div className="mt-2 flex flex-col gap-1">
                            {newFiles.map((file, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-blue-50 border border-blue-200 rounded px-2 py-1">
                                    <span className="text-xs text-blue-700">{file.name}</span>
                                    <button type="button" onClick={() => handleNewFileRemove(idx)}
                                            className="text-red-500 hover:text-red-700 font-bold text-sm">×</button>
                                </div>
                            ))}
                        </div>
                    )}
                </td>
            </tr>

        </FormTable>
    );
}