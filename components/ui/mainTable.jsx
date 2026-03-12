"use client";

import {
  getCoreRowModel,
  getExpandedRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getGroupedRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { TableHeader } from "./table/tableHeader";
import { TableBody } from "./table/tableBody";
import { getEmptyRowColumnCount } from "./table/tableUtils";

export default function MainTable({
                                    data = [],
                                    columns = [],
                                    onRowClick,
                                    onRowDoubleClick,
                                    pageSize = 30,
                                    fitDataRows = false,
                                    selectedRowId = null,
                                    isAdd = false,
                                    filters = {},
                                    onFacetedValues,
                                    groupBy = [],
                                    showSummary = false,
                                    summaryCalculations = {},
                                    showGroupSummary = false,
                                    columnVisibility = {},
                                    onColumnVisibilityChange,
                                    renderSubComponent,
                                    expandedRows = {},
                                    enableInfiniteScroll = false,
                                    onLoadMore,
                                    hasMore = true,
                                    infiniteScrollOffset = 10,
                                    enableVirtualization = false,
                                    subColumns,
                                    subDataKey,
                                    subSummaryFn,
                                  }) {
  const tableRef = useRef(null);
  const triggerRowRef = useRef(null);
  const tableContainerRef = useRef(null);

  useEffect(() => {
    if (isAdd && tableRef.current) {
      tableRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [isAdd]);

  const isLoadingRef = useRef(false);

  useEffect(() => {
    if (!enableInfiniteScroll || !hasMore || !onLoadMore) return;

    const container = tableContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isLoadingRef.current) return;

      const { scrollTop, scrollHeight, clientHeight } = container;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      if (scrollPercentage > 0.8) {
        isLoadingRef.current = true;
        onLoadMore();
      }
    };

    if (enableVirtualization) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    } else if (triggerRowRef.current) {
      const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting && !isLoadingRef.current) {
              isLoadingRef.current = true;
              onLoadMore();
            }
          },
          {
            root: container,
            threshold: 0.1,
            rootMargin: "100px",
          }
      );

      observer.observe(triggerRowRef.current);
      return () => observer.disconnect();
    }
  }, [
    enableInfiniteScroll,
    hasMore,
    onLoadMore,
    enableVirtualization,
    data.length,
  ]);

  useEffect(() => {
    isLoadingRef.current = false;
  }, [data.length]);

  const [grouping, setGrouping] = useState(groupBy);
  const [expanded, setExpanded] = useState({});
  const [sorting, setSorting] = useState([]);
  const [columnSizing, setColumnSizing] = useState({});

  const initialColumnVisibility = useMemo(() => {
    const visibility = { ...columnVisibility };
    columns.forEach((column) => {
      if (column.meta?.hidden && visibility[column.accessorKey] === undefined) {
        visibility[column.accessorKey] = false;
      }
    });
    return visibility;
  }, [columns, columnVisibility]);

  const columnFilters = useMemo(
      () =>
          Object.entries(filters || {})
              .filter(
                  ([_, value]) => value !== undefined && value !== null && value !== ""
              )
              .map(([key, value]) => ({ id: key, value })),
      [filters]
  );

  const hasFilters = Object.keys(filters || {}).length > 0;
  const isFilterable = hasFilters || onFacetedValues;

  const filterFns = {
    faceted: (row, columnId, value) => {
      return value.includes(row.getValue(columnId));
    },
    includesString: (row, columnId, value) => {
      const cellValue = row.getValue(columnId);
      return cellValue?.toString().toLowerCase().includes(value.toLowerCase());
    },
    exactMatch: (row, columnId, value) => {
      if (!value) return true;
      return row.getValue(columnId) === value;
    },
  };

  const calculateFacetedValues = useMemo(() => {
    return (table, columns) => {
      if (!table || !columns) return {};

      const facetedValues = {};
      columns.forEach((column) => {
        if (column.accessorKey && column.filterFn === "faceted") {
          try {
            const tableColumn = table.getColumn(column.accessorKey);
            if (tableColumn) {
              const values = tableColumn.getFacetedUniqueValues();
              if (values) {
                facetedValues[column.accessorKey] = Array.from(values.keys())
                    .filter(
                        (value) =>
                            value !== null && value !== undefined && value !== ""
                    )
                    .sort();
              }
            }
          } catch (error) {
            console.error(
                `Error getting faceted values for ${column.accessorKey}:`,
                error
            );
          }
        }
      });
      return facetedValues;
    };
  }, []);

  const [globalFilter, setGlobalFilter] = useState("");

  const columnsWithDefaults = useMemo(() => {
    const processColumn = (col) => {
      const processed = {
        ...col,
        size: col.size || (col.meta?.width ? parseInt(col.meta.width) : 150),
        minSize:
            col.minSize ||
            (col.meta?.minWidth ? parseInt(col.meta.minWidth) : 40),
        maxSize:
            col.maxSize ||
            (col.meta?.maxWidth ? parseInt(col.meta.maxWidth) : 500),
      };

      if (col.columns) {
        processed.columns = col.columns.map(processColumn);
      }

      return processed;
    };

    return columns.map(processColumn);
  }, [columns]);

  const table = useReactTable({
    data: data || [],
    columns: columnsWithDefaults,
    filterFns,
    state: {
      grouping,
      expanded: true,
      sorting,
      columnVisibility: initialColumnVisibility,
      columnSizing,
      ...(isFilterable && { columnFilters: columnFilters }),
      ...(isFilterable && { globalFilter }),
    },
    onColumnVisibilityChange,
    columnResizeMode: "onChange",
    columnResizeDirection: "ltr",
    enableColumnResizing: true,
    onColumnSizingChange: setColumnSizing,
    onGroupingChange: setGrouping,
    onExpandedChange: setExpanded,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    ...(isFilterable && {
      onGlobalFilterChange: setGlobalFilter,
      getFilteredRowModel: getFilteredRowModel(),
      getFacetedRowModel: getFacetedRowModel(),
      getFacetedUniqueValues: getFacetedUniqueValues(),
    }),
    groupedColumnMode: "reorder",
    enableGrouping: true,
  });

  useEffect(() => {
    if (!onFacetedValues || !table || !columns.length) return;

    const timer = setTimeout(() => {
      try {
        const facetedValues = calculateFacetedValues(table, columns);
        onFacetedValues(facetedValues);
      } catch (error) {
        console.error("Error calculating faceted values:", error);
      }
    }, 100);
    return () => clearTimeout(timer);
  }, [data?.length]);

  const emptyRowColumnCount = getEmptyRowColumnCount(table, columns);

  const rows = table.getRowModel().rows;

  const getRowHeight = useCallback(
      (index) => {
        const row = rows[index];
        if (!row) return 25;

        let height = 25;

        const rowId = row.original.pjtPjtId || row.original.id;
        if (subDataKey && expandedRows[rowId]) {
          const subData = row.original[subDataKey];
          if (subData?.length > 0) {
            const subRowCount = subData.length + (subSummaryFn ? 1 : 0);
            height += subRowCount * 25;
          }
        }

        return height;
      },
      [rows, expandedRows, subDataKey, subSummaryFn]
  );

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableContainerRef.current,
    estimateSize: getRowHeight,
    overscan: 5,
    enabled: enableVirtualization,
  });

  const prevExpandedRowsRef = useRef(expandedRows);
  useEffect(() => {
    if (enableVirtualization && prevExpandedRowsRef.current !== expandedRows) {
      prevExpandedRowsRef.current = expandedRows;
      requestAnimationFrame(() => {
        rowVirtualizer.measure();
      });
    }
  });

  const virtualRows = enableVirtualization
      ? rowVirtualizer.getVirtualItems()
      : [];
  const totalSize = enableVirtualization ? rowVirtualizer.getTotalSize() : 0;

  const paddingTop =
      enableVirtualization && virtualRows.length > 0
          ? virtualRows[0]?.start || 0
          : 0;
  const paddingBottom =
      enableVirtualization && virtualRows.length > 0
          ? totalSize - (virtualRows[virtualRows.length - 1]?.end || 0)
          : 0;

  // 실제 표시 행 수: fitDataRows면 데이터 수, 아니면 pageSize, 최대 25
  const effectivePageSize = Math.min(
      fitDataRows ? (data.length || 0) : pageSize,
      25
  );

  return (
      <>
        <div
            ref={tableContainerRef}
            className="w-full overflow-x-auto overflow-y-auto text-gray-800 rounded-lg rounded-tr-sm drop-shadow-sm transition-all duration-300 ease-in-out"
            style={{ maxHeight: fitDataRows
                  ? `${32.5 + 25 * (data.length || 0) + 1}px`
                  : `${32.5 + 25 * pageSize + 1}px`
            }}
        >
          <table
              className="border-separate border-spacing-0 z-20"
              ref={tableRef}
              style={{ width: `max(100%, ${table.getCenterTotalSize()}px)` }}
          >
            <TableHeader table={table} />
            <TableBody
                table={table}
                isAdd={isAdd}
                selectedRowId={selectedRowId}
                onRowClick={onRowClick}
                onRowDoubleClick={onRowDoubleClick}
                emptyRowColumnCount={emptyRowColumnCount}
                pageSize={effectivePageSize}
                showSummary={showSummary}
                summaryCalculations={summaryCalculations}
                showGroupSummary={showGroupSummary}
                renderSubComponent={renderSubComponent}
                expandedRows={expandedRows}
                triggerRowRef={enableInfiniteScroll ? triggerRowRef : null}
                infiniteScrollOffset={infiniteScrollOffset}
                enableVirtualization={enableVirtualization}
                virtualRows={virtualRows}
                paddingTop={paddingTop}
                paddingBottom={paddingBottom}
                columns={columns}
                subColumns={subColumns}
                subDataKey={subDataKey}
                subSummaryFn={subSummaryFn}
            />
          </table>
        </div>
      </>
  );
}