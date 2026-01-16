import { compareDates } from '@/libs/calculator';

export default function MyDatepicker({
  startDate,
  endDate,
  onChange,
  size = 'default', // 'small' | 'default'
  disabled = false,
}) {
  const handleStartDateChange = (e) => {
    const value = e.target.value;
    onChange([value, endDate]);
  };

  const handleEndDateChange = (e) => {
    const value = e.target.value;
    if (!compareDates(startDate, value)) {
      onChange([startDate, startDate]);
      return;
    }
    onChange([startDate, value]);
  };

  const sizeStyles = {
    default: {
      className: disabled
        ? 'text-xs border-1 border-gray-200 p-1 pl-2 min-w-28 h-8 rounded bg-gray-200 text-gray-400 cursor-not-allowed'
        : 'text-xs border-1 border-gray-200 p-1 pl-2 min-w-28 h-8 rounded bg-gray-50 text-gray-500 focus:outline-orange-400 focus:bg-orange-100',
    },
    small: {
      className: disabled
        ? 'text-[0.6rem] border-1 border-gray-300 p-0.5 pl-2 min-w-14 h-6 rounded bg-gray-200 text-gray-800 cursor-not-allowed'
        : 'text-[0.6rem] border-1 border-gray-300 p-0.5 pl-2 min-w-14 h-6 rounded bg-white text-black focus:outline-orange-400 focus:bg-orange-100',
    },
  };

  const currentStyles = sizeStyles[size] || sizeStyles.default;

  return (
    <div
      className='flex justify-between gap-1'
      style={{ alignItems: 'center' }}
    >
      <input
        type='date'
        value={startDate || ''}
        onChange={handleStartDateChange}
        disabled={disabled}
        className={currentStyles.className}
        placeholder='시작일'
      />
      <span style={{ color: '#6b7280' }}>~</span>
      <input
        type='date'
        value={endDate || ''}
        onChange={handleEndDateChange}
        disabled={disabled}
        className={currentStyles.className}
        placeholder='종료일'
      />
    </div>
  );
}
