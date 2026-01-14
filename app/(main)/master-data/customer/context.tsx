//필터 상태 관리하는곳
import { createContext, useContext, useState } from 'react';

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const date = useDate();

  const [clientFilters, setClientFilters] = useState({});
  const [serverFilters, setServerFilters] = useState({
    period: { startDate: date.sixMonthsAgo(), endDate: date.format() },
  });
  const [facetedValues, setFacetedValues] = useState({});

  const onSearch = (filterData, onComplete) => {
    console.log('필터 변경:', filterData);
    setClientFilters(filterData.client);
    setServerFilters(filterData.server);

    // 상태 업데이트 후 콜백 실행
    if (onComplete) {
      setTimeout(onComplete, 0);
    }
  };

  const value = {
    clientFilters,
    serverFilters,
    facetedValues,
    setFacetedValues,
    onSearch,
  };

  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

export function useFilter() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
}
