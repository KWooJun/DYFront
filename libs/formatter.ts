// 숫자 콤마
export const commaNumber = (value: number) => {
  if (Object.is(value, -0)) {
    return "0";
  }
  return Number(value || 0).toLocaleString();
};

//숫자 콤마 제거
export const parseNumber = (value: string | number): number => {
  if (typeof value === "number") return value;
  return Number(value.replace(/,/g, ""));
};

/**
 * 사업자등록번호 포맷팅 (000-00-00000)
 * @param value - 입력값 (숫자만 또는 하이픈 포함)
 * @returns 포맷팅된 사업자등록번호
 */
export const formatBusinessNumber = (value: string): string => {
  // 숫자만 추출
  const numbers = value.replace(/[^\d]/g, "");

  // 10자리로 제한
  const limited = numbers.slice(0, 10);

  // 포맷팅: 000-00-00000
  if (limited.length <= 3) {
    return limited;
  } else if (limited.length <= 5) {
    return `${limited.slice(0, 3)}-${limited.slice(3)}`;
  } else {
    return `${limited.slice(0, 3)}-${limited.slice(3, 5)}-${limited.slice(5)}`;
  }
};

/**
 * 전화번호 포맷팅 (자동 하이픈 추가)
 * 지역번호, 휴대폰 번호 등 다양한 형식 지원
 * @param value - 입력값 (숫자만 또는 하이픈 포함)
 * @returns 포맷팅된 전화번호
 */
export const formatPhoneNumber = (value: string): string => {
  // 숫자만 추출
  const numbers = value.replace(/[^\d]/g, "");

  // 11자리로 제한 (최대 길이)
  const limited = numbers.slice(0, 11);

  // 휴대폰 번호 (010, 011, 016, 017, 018, 019)
  if (limited.startsWith("01")) {
    if (limited.length <= 3) {
      return limited;
    } else if (limited.length <= 7) {
      return `${limited.slice(0, 3)}-${limited.slice(3)}`;
    } else {
      return `${limited.slice(0, 3)}-${limited.slice(3, 7)}-${limited.slice(7)}`;
    }
  }

  // 서울 지역번호 (02)
  if (limited.startsWith("02")) {
    if (limited.length <= 2) {
      return limited;
    } else if (limited.length <= 5) {
      return `${limited.slice(0, 2)}-${limited.slice(2)}`;
    } else if (limited.length <= 6) {
      return `${limited.slice(0, 2)}-${limited.slice(2, 5)}-${limited.slice(5)}`;
    } else {
      return `${limited.slice(0, 2)}-${limited.slice(2, 6)}-${limited.slice(6)}`;
    }
  }

  // 기타 지역번호 (031, 032, 051, 053 등)
  if (limited.length <= 3) {
    return limited;
  } else if (limited.length <= 6) {
    return `${limited.slice(0, 3)}-${limited.slice(3)}`;
  } else if (limited.length <= 7) {
    return `${limited.slice(0, 3)}-${limited.slice(3, 6)}-${limited.slice(6)}`;
  } else {
    return `${limited.slice(0, 3)}-${limited.slice(3, 7)}-${limited.slice(7)}`;
  }
};

/**
 * 포맷팅 제거 (숫자만 추출)
 * @param value - 포맷팅된 값
 * @returns 숫자만 추출된 값
 */
export const removeFormat = (value: string): string => {
  return value.replace(/[^\d]/g, "");
};

/**
 * 숫자 자릿수 제한 (범용)
 * @param value - 입력값 (문자열 또는 숫자)
 * @param maxDigits - 최대 자릿수
 * @returns 자릿수가 제한된 숫자 문자열
 */
export const limitDigits = (
  value: string | number,
  maxDigits: number,
): string => {
  // 숫자만 추출
  const numbers = String(value).replace(/[^\d]/g, "");

  // 최대 자릿수로 제한
  return numbers.slice(0, maxDigits);
};

/**
 * 숫자 2자리 제한
 */
export const limitDigits2 = (value: string | number): string => {
  const numbers = String(value).replace(/[^\d]/g, "");
  return numbers.slice(0, 2);
};

/**
 * 숫자 3자리 제한
 */
export const limitDigits3 = (value: string | number): string => {
  const numbers = String(value).replace(/[^\d]/g, "");
  return numbers.slice(0, 3);
};

/**
 * 숫자 4자리 제한
 */
export const limitDigits4 = (value: string | number): number | string => {
  const numbers = String(value).replace(/[^\d]/g, "");
  const limited = numbers.slice(0, 4);
  return limited === "" ? "" : Number(limited);
};
