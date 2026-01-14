declare global {
  interface Date {
    /**
     * 날짜를 지정된 형식의 문자열로 변환
     *
     * @param format - 포맷팅
     * - 연도
     *   - `YYYY`: 4자리 연도 (예: 2026)
     *   - `YY`: 2자리 연도 (예: 26)
     * - 월
     *   - `MM`: 2자리 월 (01-12)
     *   - `M`: 1~2자리 월 (1-12)
     * - 일
     *   - `DD`: 2자리 일 (01-31)
     *   - `D`: 1~2자리 일 (1-31)
     * - 시간 (24시간 형식)
     *   - `HH`: 2자리 시간 (00-23)
     *   - `H`: 1~2자리 시간 (0-23)
     * - 시간 (12시간 형식)
     *   - `hh`: 2자리 시간 (01-12)
     *   - `h`: 1~2자리 시간 (1-12)
     * - 분
     *   - `mm`: 2자리 분 (00-59)
     *   - `m`: 1~2자리 분 (0-59)
     * - 초
     *   - `ss`: 2자리 초 (00-59)
     *   - `s`: 1~2자리 초 (0-59)
     * - 요일
     *   - `day`: 한글 요일 단축형 (일, 월, 화, 수, 목, 금, 토)
     *   - `DAY`: 한글 요일 전체형 (일요일, 월요일, ...)
     * - 오전/오후
     *   - `A`: 오전 또는 오후
     *
     * @returns 포맷팅된 날짜 문자열
     *
     * @example
     * // 날짜 형식
     * new Date(2026, 0, 12).format('YYYY-MM-DD')
     * // => '2026-01-12'
     *
     * new Date(2026, 0, 12).format('YYYY년 MM월 DD일')
     * // => '2026년 01월 12일'
     *
     * new Date(2026, 0, 12).format('YY.M.D')
     * // => '26.1.12'
     *
     */
    format(format: string): string;

    /**
     * ISO 8601 형식으로 날짜 반환 (YYYY-MM-DD)
     * @returns ISO 형식의 날짜 문자열
     */
    toDateString(): string;

    /**
     * 한국어 형식으로 날짜 반환
     * @param includeDay - 요일 포함 여부
     * @returns 한국어 날짜 문자열
     */
    toKoreanString(includeDay?: boolean): string;

    /**
     * 시간 포함 한국어 형식
     * @returns 한국어 날짜+시간 문자열
     */
    toKoreanDateTime(): string;

    /**
     * 날짜에 일수 더하기
     * @param days - 더할 일수 (음수 가능)
     * @returns 새로운 Date 객체
     */
    addDays(days: number): Date;

    /**
     * 날짜에 월 더하기
     * @param months - 더할 월수 (음수 가능)
     * @returns 새로운 Date 객체
     */
    addMonths(months: number): Date;

    /**
     * 날짜에 년 더하기
     * @param years - 더할 년수 (음수 가능)
     * @returns 새로운 Date 객체
     */
    addYears(years: number): Date;

    /**
     * 날짜에 시간 더하기
     * @param hours - 더할 시간 (음수 가능)
     * @returns 새로운 Date 객체
     */
    addHours(hours: number): Date;

    /**
     * 날짜에 분 더하기
     * @param minutes - 더할 분 (음수 가능)
     * @returns 새로운 Date 객체
     */
    addMinutes(minutes: number): Date;

    /**
     * 두 날짜 간의 일수 차이 계산
     * @param otherDate - 비교할 날짜
     * @returns 일수 차이 (this - otherDate)
     */
    diffDays(otherDate: Date): number;

    /**
     * 두 날짜 간의 시간 차이 계산
     * @param otherDate - 비교할 날짜
     * @returns {days, hours, minutes, seconds}
     */
    diff(otherDate: Date): {
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
    };

    /**
     * 날짜가 같은 날인지 확인
     * @param otherDate - 비교할 날짜
     */
    isSameDay(otherDate: Date): boolean;

    /**
     * 날짜가 이전인지 확인 (시간 무시)
     * @param otherDate - 비교할 날짜
     */
    isBefore(otherDate: Date): boolean;

    /**
     * 날짜가 이후인지 확인 (시간 무시)
     * @param otherDate - 비교할 날짜
     */
    isAfter(otherDate: Date): boolean;

    /**
     * 날짜가 범위 내에 있는지 확인
     * @param startDate - 시작 날짜
     * @param endDate - 종료 날짜
     */
    isBetween(startDate: Date, endDate: Date): boolean;

    /**
     * 요일을 한글로 반환
     * @param full - true면 '월요일', false면 '월'
     * @returns 한글 요일
     */
    getKoreanDay(full?: boolean): string;

    /**
     * 오전/오후 반환
     * @returns '오전' 또는 '오후'
     */
    getKoreanPeriod(): string;

    /**
     * 주말 여부 확인
     */
    isWeekend(): boolean;

    /**
     * 평일 여부 확인
     */
    isWeekday(): boolean;

    /**
     * 월의 첫날 반환
     */
    getFirstDayOfMonth(): Date;

    /**
     * 월의 마지막날 반환
     */
    getLastDayOfMonth(): Date;

    /**
     * 오늘인지 확인
     */
    isToday(): boolean;

    /**
     * 어제인지 확인
     */
    isYesterday(): boolean;

    /**
     * 내일인지 확인
     */
    isTomorrow(): boolean;

    /**
     * 시간을 00:00:00으로 초기화
     * @returns 새로운 Date 객체
     */
    startOfDay(): Date;

    /**
     * 시간을 23:59:59로 설정
     * @returns 새로운 Date 객체
     */
    endOfDay(): Date;

    /**
     * 상대 시간 표시 (방금, 5분 전, 1시간 전 등)
     */
    fromNow(): string;
  }

  interface DateConstructor {
    /**
     * 문자열을 Date 객체로 파싱
     * @param dateString - 날짜 문자열
     */
    parse2(dateString: string): Date;

    /**
     * 오늘 날짜 반환 (시간은 00:00:00)
     */
    today(): Date;

    /**
     * 어제 날짜 반환
     */
    yesterday(): Date;

    /**
     * 내일 날짜 반환
     */
    tomorrow(): Date;
  }
}

Date.prototype.format = function (format: string): string {
  const year = this.getFullYear();
  const month = this.getMonth() + 1;
  const date = this.getDate();
  const hours = this.getHours();
  const minutes = this.getMinutes();
  const seconds = this.getSeconds();
  const day = this.getDay();

  const dayNames = ["일", "월", "화", "수", "목", "금", "토"];

  const pad = (num: number, size = 2) => String(num).padStart(size, "0");

  return format
    .replace(/YYYY/g, String(year))
    .replace(/YY/g, String(year).slice(-2))
    .replace(/MM/g, pad(month))
    .replace(/M/g, String(month))
    .replace(/DD/g, pad(date))
    .replace(/D/g, String(date))
    .replace(/HH/g, pad(hours))
    .replace(/H/g, String(hours))
    .replace(/hh/g, pad(hours % 12 || 12))
    .replace(/h/g, String(hours % 12 || 12))
    .replace(/mm/g, pad(minutes))
    .replace(/m/g, String(minutes))
    .replace(/ss/g, pad(seconds))
    .replace(/s/g, String(seconds))
    .replace(/day/g, dayNames[day])
    .replace(/DAY/g, dayNames[day] + "요일")
    .replace(/A/g, hours < 12 ? "오전" : "오후");
};

Date.prototype.toDateString = function (): string {
  return this.format("YYYY-MM-DD");
};

Date.prototype.toKoreanString = function (includeDay = false): string {
  if (includeDay) {
    return this.format("YYYY년 MM월 DD일 (day)");
  }
  return this.format("YYYY년 MM월 DD일");
};

Date.prototype.toKoreanDateTime = function (): string {
  return this.format("YYYY년 MM월 DD일 A h시 mm분");
};

// 날짜 연산
Date.prototype.addDays = function (days: number): Date {
  const result = new Date(this);
  result.setDate(result.getDate() + days);
  return result;
};

Date.prototype.addMonths = function (months: number): Date {
  const result = new Date(this);
  result.setMonth(result.getMonth() + months);
  return result;
};

Date.prototype.addYears = function (years: number): Date {
  const result = new Date(this);
  result.setFullYear(result.getFullYear() + years);
  return result;
};

Date.prototype.addHours = function (hours: number): Date {
  const result = new Date(this);
  result.setHours(result.getHours() + hours);
  return result;
};

Date.prototype.addMinutes = function (minutes: number): Date {
  const result = new Date(this);
  result.setMinutes(result.getMinutes() + minutes);
  return result;
};

// 날짜 비교 및 차이 계산
Date.prototype.diffDays = function (otherDate: Date): number {
  const diff = this.getTime() - otherDate.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
};

Date.prototype.diff = function (otherDate: Date): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const diffMs = Math.abs(this.getTime() - otherDate.getTime());

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
};

Date.prototype.isSameDay = function (otherDate: Date): boolean {
  return (
    this.getFullYear() === otherDate.getFullYear() &&
    this.getMonth() === otherDate.getMonth() &&
    this.getDate() === otherDate.getDate()
  );
};

Date.prototype.isBefore = function (otherDate: Date): boolean {
  const thisDate = new Date(
    this.getFullYear(),
    this.getMonth(),
    this.getDate()
  );
  const compareDate = new Date(
    otherDate.getFullYear(),
    otherDate.getMonth(),
    otherDate.getDate()
  );
  return thisDate < compareDate;
};

Date.prototype.isAfter = function (otherDate: Date): boolean {
  const thisDate = new Date(
    this.getFullYear(),
    this.getMonth(),
    this.getDate()
  );
  const compareDate = new Date(
    otherDate.getFullYear(),
    otherDate.getMonth(),
    otherDate.getDate()
  );
  return thisDate > compareDate;
};

Date.prototype.isBetween = function (startDate: Date, endDate: Date): boolean {
  return this >= startDate && this <= endDate;
};

// 한국어 날짜 처리
Date.prototype.getKoreanDay = function (full = false): string {
  const days = full
    ? ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"]
    : ["일", "월", "화", "수", "목", "금", "토"];
  return days[this.getDay()];
};

Date.prototype.getKoreanPeriod = function (): string {
  return this.getHours() < 12 ? "오전" : "오후";
};

Date.prototype.isWeekend = function (): boolean {
  const day = this.getDay();
  return day === 0 || day === 6;
};

Date.prototype.isWeekday = function (): boolean {
  return !this.isWeekend();
};

// 유틸리티 메서드
Date.prototype.getFirstDayOfMonth = function (): Date {
  return new Date(this.getFullYear(), this.getMonth(), 1);
};

Date.prototype.getLastDayOfMonth = function (): Date {
  return new Date(this.getFullYear(), this.getMonth() + 1, 0);
};

Date.prototype.isToday = function (): boolean {
  const today = new Date();
  return this.isSameDay(today);
};

Date.prototype.isYesterday = function (): boolean {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return this.isSameDay(yesterday);
};

Date.prototype.isTomorrow = function (): boolean {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return this.isSameDay(tomorrow);
};

Date.prototype.startOfDay = function (): Date {
  const result = new Date(this);
  result.setHours(0, 0, 0, 0);
  return result;
};

Date.prototype.endOfDay = function (): Date {
  const result = new Date(this);
  result.setHours(23, 59, 59, 999);
  return result;
};

Date.prototype.fromNow = function (): string {
  const now = new Date();
  const diffMs = now.getTime() - this.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "방금";
  if (diffMin < 60) return `${diffMin}분 전`;
  if (diffHour < 24) return `${diffHour}시간 전`;
  if (diffDay < 7) return `${diffDay}일 전`;
  if (diffDay < 30) return `${Math.floor(diffDay / 7)}주 전`;
  if (diffDay < 365) return `${Math.floor(diffDay / 30)}개월 전`;
  return `${Math.floor(diffDay / 365)}년 전`;
};

// 정적 메서드
Date.parse2 = function (dateString: string): Date {
  const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    return new Date(
      parseInt(match[1]),
      parseInt(match[2]) - 1,
      parseInt(match[3])
    );
  }
  return new Date(dateString);
};

Date.today = function (): Date {
  return new Date().startOfDay();
};

Date.yesterday = function (): Date {
  return new Date().addDays(-1).startOfDay();
};

Date.tomorrow = function (): Date {
  return new Date().addDays(1).startOfDay();
};

export {};
