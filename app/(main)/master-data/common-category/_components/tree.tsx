"use client";

import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import { ChevronRight, ChevronDown, FolderOpen, Folder, FileText } from "lucide-react";
import { useState } from "react";
import { useCommonCategoryPage } from "../commonCategoryPageContext";
import { CommonCategoryType } from "../types";
import { useHeight } from "@/hooks/useHeight";

export default function Tree() {
    const { selectedRow, setSelectedRow } = useCommonCategoryPage();
    const { height } = useHeight(100);
    const [expandedIds, setExpandedIds] = useState<Set<number>>(new Set());

    const { data, isLoading } = useSWR<CommonCategoryType[]>(
        "/api/master-data/common-category",
        fetcher.get,
    );

    const parents = (data || []).filter((item) => item.parentId === null);
    const children = (data || []).filter((item) => item.parentId !== null);

    const toggleExpand = (id: number) => {
        setExpandedIds((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const handleParentClick = (item: CommonCategoryType) => {
        if (!item.id) return;
        const isExpanded = expandedIds.has(item.id);
        toggleExpand(item.id);
        if (isExpanded) {
            if (selectedRow?.id === item.id) setSelectedRow(null);
        } else {
            setSelectedRow(item);
        }
    };

    const isSelected = (id?: number) => selectedRow?.id === id;
    const isParentOfSelected = (id?: number) => selectedRow?.parentId === id;

    if (isLoading) {
        return (
            <div className="relative">
                <Spinner />
            </div>
        );
    }

    return (
        <div className="rounded-lg rounded-tr-sm drop-shadow-sm bg-white transition-all duration-300 ease-in-out w-full overflow-y-auto" style={{ height }}>
            <div className="pt-2 pb-2">
                {parents.map((parent) => {
                    const isOpen = expandedIds.has(parent.id!);
                    const parentSelected = isSelected(parent.id) || isParentOfSelected(parent.id);
                    const childList = children.filter((c) => c.parentId === parent.id);

                    return (
                        <div key={parent.id} className="ml-4 mt-2">
                            {/* 대분류 */}
                            <div
                                className={`flex items-center gap-1 px-2 py-1.5 cursor-pointer hover:text-blue-600 rounded-t-md bg-gray-100 font-bold
                                    ${parentSelected ? "!bg-blue-500 !text-white hover:!text-white" : ""}`}
                                onClick={() => handleParentClick(parent)}
                            >
                                <span className="shrink-0">
                                    {isOpen ? (
                                        <ChevronDown className={`w-4 h-4 ${parentSelected ? "text-white" : "text-gray-800"}`} />
                                    ) : (
                                        <ChevronRight className={`w-4 h-4 ${parentSelected ? "text-white" : "text-gray-800"}`} />
                                    )}
                                </span>
                                <span className="shrink-0">
                                    {isOpen ? (
                                        <FolderOpen className={`w-4 h-4 ${parentSelected ? "text-white" : "text-gray-800"}`} />
                                    ) : (
                                        <Folder className={`w-4 h-4 ${parentSelected ? "text-white" : "text-gray-800"}`} />
                                    )}
                                </span>
                                <span className={`text-sm truncate font-bold ${parentSelected ? "text-white" : "text-gray-800"}`}>
                                    {parent.categoryName}
                                </span>
                            </div>

                            {/* 소분류 */}
                            {isOpen &&
                                childList.map((child, idx) => {
                                    const childSelected = isSelected(child.id);
                                    const isLast = idx === childList.length - 1;

                                    return (
                                        <div
                                            key={child.id}
                                            className={`flex items-center gap-1 px-2 py-1.5 cursor-pointer hover:text-blue-600 bg-gray-100
                                                ${isLast ? "rounded-b-md" : ""}
                                                ${childSelected ? "!bg-blue-500 !text-white hover:!text-white" : ""}`}
                                            onClick={() => setSelectedRow(child)}
                                        >
                                            <span className="w-4 shrink-0" />
                                            <span className="shrink-0">
                                                <FileText className={`w-4 h-4 ${childSelected ? "text-white" : "text-gray-800"}`} />
                                            </span>
                                            <span className={`text-sm truncate ${childSelected ? "text-white font-bold" : "text-gray-600"}`}>
                                                {child.categoryName}
                                            </span>
                                            {child.isUsed === 1 && (
                                                <span className={`ml-auto text-xs ${childSelected ? "text-white" : "text-red-500"}`}>
                                                    미사용
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}