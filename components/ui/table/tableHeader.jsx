import { flexRender } from '@tanstack/react-table';

export const TableHeader = ({ table }) => {
  const shouldRenderHeader = (header, headerGroup) => {
    // 현재 depth보다 이전 depth들을 모두 확인
    for (let i = 0; i < headerGroup.depth; i++) {
      const previousGroup = table.getHeaderGroups()[i];
      const headersWithRowSpan = previousGroup?.headers || [];

      const headerIdsWithRowSpan = headersWithRowSpan
        .filter((h) => {
          const rowSpan = h.column.columnDef.meta?.rowSpan;
          // rowSpan이 현재 depth까지 영향을 미치는지 확인
          return rowSpan && (i + rowSpan > headerGroup.depth);
        })
        .map((h) => h.column.id);

      if (headerIdsWithRowSpan.includes(header.column.id)) {
        return false;
      }
    }

    return true;
  };

  // fixed left 컬럼의 left 위치를 동적으로 계산
  const calculateFixedLeft = (headers, currentHeader) => {
    if (!currentHeader.column.columnDef.meta?.fixed) return undefined;

    let leftPosition = 0;
    for (const header of headers) {
      if (header.id === currentHeader.id) break;
      if (header.column.columnDef.meta?.fixed === 'left') {
        leftPosition += header.getSize();
      }
    }
    return leftPosition;
  };

  return (
    <thead className='sticky top-0 z-20 bg-gray-50'>
      {table.getHeaderGroups().map((headerGroup) => (
        <tr key={headerGroup.id} className='border-b border-gray-300'>
          {headerGroup.headers.map((header) => {
            if (!shouldRenderHeader(header, headerGroup)) {
              return null;
            }

            if (header.column.getIsGrouped() && !header.isPlaceholder) {
              return null;
            }

            return (
              <th
                key={header.id}
                className=' py-1 px-2 text-xs font-medium text-gray-500 border-r border-b border-gray-200 whitespace-nowrap overflow-hidden text-ellipsis relative'
                colSpan={header.colSpan}
                rowSpan={header.column.columnDef.meta?.rowSpan}
                style={{
                  width: header.getSize(),
                  minWidth: header.column.columnDef.minSize,
                  maxWidth: header.getSize(),
                  backgroundColor:
                    header.column.columnDef.meta?.backgroundColor,
                  borderRight: header.column.columnDef.meta?.border
                    ? `${header.column.columnDef.meta.border}px solid #d1d5db`
                    : undefined,
                  ...(header.column.columnDef.meta?.fixed && {
                    position: 'sticky',
                    left: calculateFixedLeft(headerGroup.headers, header),
                    zIndex: 40,
                  }),
                }}
              >
                <div
                  className={`gap-2 items-center flex justify-center ${
                    header.column.getCanSort()
                      ? 'cursor-pointer hover:text-gray-700 select-none pr-4'
                      : ''
                  }`}
                  onClick={
                    header.column.getCanSort()
                      ? header.column.getToggleSortingHandler()
                      : undefined
                  }
                >
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                  {header.column.getCanSort() && (
                    <span className='ml-1 text-gray-300 absolute right-2'>
                      {header.column.getIsSorted() === 'asc'
                        ? '↑'
                        : header.column.getIsSorted() === 'desc'
                          ? '↓'
                          : '⇅'}
                    </span>
                  )}
                </div>

                {header.column.getCanResize() && (
                  <div
                    onMouseDown={header.getResizeHandler()}
                    onTouchStart={header.getResizeHandler()}
                    className={`absolute right-0 top-0 h-full w-1 cursor-col-resize select-none touch-none ${
                      header.column.getIsResizing()
                        ? 'bg-blue-500 opacity-100'
                        : 'bg-gray-300 opacity-0 hover:opacity-100'
                    }`}
                  />
                )}
              </th>
            );
          })}
        </tr>
      ))}
    </thead>
  );
};
