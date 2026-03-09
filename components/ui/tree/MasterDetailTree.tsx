"use client";

import { Tree as ArboristTree } from "react-arborist";
import useSWR from "swr";
import { fetcher } from "@/libs/fetcher";
import Spinner from "@/components/ui/spinners";
import {
  ChevronRight,
  ChevronDown,
  FolderOpen,
  Folder,
  FileText,
} from "lucide-react";
import { useState, useEffect } from "react";

export interface TreeNode<TMaster = any, TDetail = any> {
  id: string;
  name: string;
  children?: TreeNode<TMaster, TDetail>[];
  type: "master" | "detail";
  data?: TMaster | TDetail;
  masterId?: number;
}

export interface MasterDetailTreeProps<TMaster = any, TDetail = any> {
  // API 엔드포인트
  masterApiUrl?: string;
  detailApiUrlBuilder?: (masterId: number) => string;

  // 데이터 변환 함수
  transformMasterData?: (master: TMaster) => {
    id: number;
    name: string;
    data: TMaster;
  };
  transformDetailData?: (detail: TDetail) => {
    id: string | number;
    name: string;
    data: TDetail;
  };

  // 디테일 노드의 추가 렌더링 (예: 활성화 상태 표시)
  renderDetailExtra?: (detail: TDetail) => React.ReactNode;

  // 노드 선택 콜백
  onSelectNode?: (node: TreeNode<TMaster, TDetail> | null) => void;

  // 선택된 노드 ID
  selectedNodeId?: string;

  // 트리 스타일 설정
  height?: number;
  indent?: number;
  rowHeight?: number;
}

export default function MasterDetailTree<TMaster = any, TDetail = any>({
  masterApiUrl = "/api/master-data/common-category/tree",
  detailApiUrlBuilder = (masterId: number) =>
    `/api/master-data/common-code?categoryId=${masterId}`,
  transformMasterData,
  transformDetailData,
  renderDetailExtra,
  onSelectNode,
  selectedNodeId,
  height,
  indent = 30,
  rowHeight = 30,
}: MasterDetailTreeProps<TMaster, TDetail>) {
  const [expandedMasters, setExpandedMasters] = useState<Set<number>>(
    new Set(),
  );
  const [detailsData, setDetailsData] = useState<Record<number, TDetail[]>>(
    {},
  );

  const { data: masterData, isLoading } = useSWR<TMaster[]>(
    masterApiUrl,
    fetcher.get,
  );

  useEffect(() => {
    expandedMasters.forEach(async (masterId) => {
      if (!detailsData[masterId]) {
        try {
          const details = await fetcher.get<TDetail[]>(
            detailApiUrlBuilder(masterId),
          );
          setDetailsData((prev) => ({ ...prev, [masterId]: details }));
        } catch (error) {
          console.error(
            `Failed to fetch details for master ${masterId}:`,
            error,
          );
        }
      }
    });
  }, [expandedMasters, detailsData, detailApiUrlBuilder]);

  const defaultTransformMaster = (master: any) => ({
    id: master.id,
    name: master.groupName || master.name,
    data: master,
  });

  const defaultTransformDetail = (detail: any) => ({
    id: detail.id,
    name: detail.code ? `[${detail.code}] ${detail.codeName || detail.name}` : detail.name,
    data: detail,
  });

  const _transformMasterData = transformMasterData || defaultTransformMaster;
  const _transformDetailData = transformDetailData || defaultTransformDetail;

  const treeData: TreeNode<TMaster, TDetail>[] = (masterData || []).map(
    (master) => {
      const transformed = _transformMasterData(master);
      return {
        id: `master-${transformed.id}`,
        name: transformed.name,
        type: "master" as const,
        data: transformed.data,
        masterId: transformed.id,
        children:
          detailsData[transformed.id]?.map((detail: TDetail) => {
            const detailTransformed = _transformDetailData(detail);
            return {
              id: `detail-${detailTransformed.id}`,
              name: detailTransformed.name,
              type: "detail" as const,
              data: detailTransformed.data,
            };
          }) || [],
      };
    },
  );

  function Node({ node, style, dragHandle }: any) {
    const isMaster = node.data.type === "master";
    const isOpen = node.isOpen;
    const shouldHighlight = isMaster ? isOpen : true;
    const isSelected = selectedNodeId === node.data.id;
    const isParentSelected = !isMaster && node.parent?.data?.id === selectedNodeId;

    const isLastDetail =
      !isMaster &&
      node.parent &&
      node.parent.children[node.parent.children.length - 1]?.id === node.id;

    const handleClick = () => {
      if (isMaster && node.data.masterId) {
        const wasOpen = node.isOpen;

        if (wasOpen) {
          // 열린 상태에서 클릭 -> 닫히면서 선택 취소
          setExpandedMasters((prev) => {
            const newSet = new Set(prev);
            newSet.delete(node.data.masterId);
            return newSet;
          });
          if (isSelected) {
            onSelectNode?.(null);
          }
        } else {
          // 닫힌 상태에서 클릭 -> 열리면서 선택
          setExpandedMasters((prev) => new Set(prev).add(node.data.masterId));
          onSelectNode?.(node.data);
        }
        node.toggle();
      }
      // detail 노드는 클릭해도 아무 동작 안함
    };

    return (
      <div
        ref={dragHandle}
        style={style}
        className={`flex items-center gap-1 px-2 py-1.5 cursor-pointer hover:text-blue-600 ml-4 ${isMaster ? "mt-2" : ""} ${isLastDetail ? "rounded-b-md rounded-t-none" : ""} ${
          shouldHighlight ? "bg-gray-100 font-bold rounded-t-md" : ""
        } ${isSelected || isParentSelected ? "bg-blue-500! text-white! hover:text-white!" : ""}`}
        onClick={handleClick}
      >
        {isMaster && (
          <span className="shrink-0">
            {node.isOpen ? (
              <ChevronDown
                className={`w-4 h-4 ${isSelected || isParentSelected ? "text-white" : shouldHighlight ? "font-bold" : "text-gray-800"}`}
              />
            ) : (
              <ChevronRight
                className={`w-4 h-4 ${isSelected || isParentSelected ? "text-white" : shouldHighlight ? "font-bold" : "text-gray-800"}`}
              />
            )}
          </span>
        )}

        <span className="shrink-0">
          {isMaster ? (
            node.isOpen ? (
              <FolderOpen
                className={`w-4 h-4 ${isSelected || isParentSelected ? "text-white" : shouldHighlight ? "font-bold" : "text-gray-800"}`}
              />
            ) : (
              <Folder
                className={`w-4 h-4 ${isSelected || isParentSelected ? "text-white" : shouldHighlight ? "font-bold" : "text-gray-800"}`}
              />
            )
          ) : (
            <FileText
              className={`w-4 h-4 ${isSelected || isParentSelected ? "text-white" : shouldHighlight ? "font-bold" : "text-gray-800"}`}
            />
          )}
        </span>

        <span
          className={`text-sm truncate ${isSelected || isParentSelected ? "text-white font-bold" : shouldHighlight ? "font-bold" : "text-gray-600"}`}
        >
          {node.data.name}
        </span>

        {!isMaster && renderDetailExtra && renderDetailExtra(node.data.data)}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="relative">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="rounded-lg rounded-tr-sm drop-shadow-sm bg-white transition-all duration-300 ease-in-out w-full">
      <ArboristTree
        data={treeData}
        openByDefault={false}
        height={height}
        indent={indent}
        rowHeight={rowHeight}
        overscanCount={1}
        paddingTop={8}
        paddingBottom={8}
      >
        {Node}
      </ArboristTree>
    </div>
  );
}
