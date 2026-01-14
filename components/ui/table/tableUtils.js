// 실제 렌더링되는 컬럼 수를 계산 (중첩 구조 고려)
export const getRenderedColumnCount = (table, columns) => {
  if (!columns || columns.length === 0) return 0;
  const leafColumns = table.getAllLeafColumns();
  return leafColumns.length;
};

// accessorKey를 가진 컬럼 수 계산
export const getAccessorKeyColumnCount = (columns) => {
  if (!columns) return 0;

  const countAccessorKeys = (cols) => {
    return cols.reduce((count, col) => {
      if (col.accessorKey) {
        return count + 1;
      } else if (col.columns) {
        return count + countAccessorKeys(col.columns);
      }
      return count;
    }, 0);
  };

  return countAccessorKeys(columns);
};

// 빈 행을 렌더링할 때 사용할 컬럼 수
export const getEmptyRowColumnCount = (table, columns) => {
  return (
    getRenderedColumnCount(table, columns) ||
    getAccessorKeyColumnCount(columns) ||
    1
  );
};
