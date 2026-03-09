/*
 * @typedef {object} pathType
 * @property {string} [text]
 * @property {string} [path]
 * @property {pathType[]} [children]
 * @property {number} [no]
 */

const MAIN = {
  "master-data": "/master-data",
  production: "/production",
  material: "/material",
  quality: "/quality",
  energy: "/energy",
  facility: "/facility",
  monitoring: "/monitoring",
  pop: "/pop",
  system: "/system",
};

export const PATH = [
  {
    text: "기준정보",
    path: MAIN["master-data"],
    children: [
      { no: 1, text: "공통코드", path: `${MAIN["master-data"]}/common-category` },
      { no: 2, text: "제품 등록", path: `${MAIN["master-data"]}/product` },
      { no: 3, text: "거래처 관리", path: `${MAIN["master-data"]}/customer` },
      { no: 4, text: "원자재 등록", path: `${MAIN["master-data"]}/material` },
    ],
  },
  {
    text: "생산관리",
    path: `${MAIN["production"]}/production-plan`,
    children: [
      { no: 5, text: "생산계획", path: `${MAIN["production"]}/production-plan` },
      { no: 6, text: "생산일보", path: `${MAIN["production"]}/production-report` },
      { no: 7, text: "기간별/제품별 생산실적조회", path: `${MAIN["production"]}/production-performance` },
      { no: 8, text: "생산성과 분석", path: `${MAIN["production"]}/production-analysis` },
      { no: 9, text: "표준운영절차", path: `${MAIN["production"]}/sop` },
    ],
  },
  {
    text: "재고관리",
    path: MAIN.material,
    children: [
      { no: 10, text: "자재입고/불출", path: `${MAIN.material}/receipt-issue` },
      { no: 11, text: "수불관리", path: `${MAIN.material}/stock-management` },
      { no: 12, text: "재고관리", path: `${MAIN.material}/payment-management` },
      { no: 13, text: "재고조정", path: `${MAIN.material}/adjustment`},
    ],
  },
  {
    text: "품질관리",
    path: MAIN.quality,
    children: [
      { no: 14, text: "품질검사", path: `${MAIN.quality}/quality-inspection` },
      { no: 15, text: "품질이력관리", path: `${MAIN.quality}/quality-history` },
      { no: 16, text: "불량분석", path: `${MAIN.quality}/defective-analysis` },
    ],
  },
  {
    text: "전기에너지",
    path: MAIN.energy,
    children: [
      { no: 17, text: "종합전력 사용량 정보", path: `${MAIN.energy}/total-usage` },
      { no: 18, text: "기간별전력 사용량정보조회", path: `${MAIN.energy}/period-usage` },
      { no: 19, text: "설비별 전력 사용량 정보조회", path: `${MAIN.energy}/equipment-usage` },
      { no: 20, text: "AI기반 전기에너지 사용예측/분석", path: `${MAIN.energy}/ai-prediction` },
    ],
  },
  {
    text: "설비관리",
    path: MAIN.facility,
    children: [
      { no: 21, text: "설비등록", path: `${MAIN.facility}/facility-registration` },
      { no: 22, text: "점검관리", path: `${MAIN.facility}/inspection-management` },
      { no: 23, text: "고장이력/분석", path: `${MAIN.facility}/fault-history` },
    ],
  },
  {
    text: "모니터링",
    path: MAIN.monitoring,
    children: [
      { no: 24, text: "생산현황 모니터링", path: `${MAIN.monitoring}/production-status` },
      { no: 25, text: "설비상태 모니터링", path: `${MAIN.monitoring}/facility-status` },
      { no: 26, text: "실시간재고 모니터링", path: `${MAIN.monitoring}/material-status` },
      { no: 27, text: "KPI 핵심성과지표 모니터링", path: `${MAIN.monitoring}/kpi` },
    ],
  },
  {
    text: "POP",
    path: MAIN.pop,
    children: [
      { no: 28, text: "입고/출고 등록", path: `${MAIN.monitoring}/receiving-shipment` },
      { no: 29, text: "불량/비가동 등록", path: `${MAIN.monitoring}/defective-non-operational` },
      { no: 30, text: "이상발생등록", path: `${MAIN.monitoring}/abnormal-occurrence` },
    ],
  },
  {
    text: "시스템",
    path: MAIN.system,
    children: [
      { no: 31, text: "사용자 등록", path: `${MAIN.system}/user` },
      { no: 32, text: "사용자 그룹권한 관리", path: `${MAIN.system}/user-role` },
      { no: 33, text: "그룹 등록", path: `${MAIN.system}/group` },
      { no: 34, text: "그룹 권한 설정", path: `${MAIN.system}/group-role` },
      { no: 35, text: "시스템 보안", path: `${MAIN.system}/security` },
      { no: 36, text: "사용이력 관리", path: `${MAIN.system}/login-history` },
      { no: 37, text: "사용자 개인 관리", path: `${MAIN.system}/profile` },
    ],
  },
];

/**
 * 사용자 권한에 따라 필터링된 PATH 반환
 * @param {Array} roles - 사용자 권한 배열 (각 권한 객체에는 moduleId, create, read, update, delete, hidden 포함)
 * @returns {Array} 권한이 있는 메뉴만 필터링된 PATH
 */
export const getFilteredPath = (roles) => {
  if (!roles || !Array.isArray(roles)) {
    return [];
  }

  // moduleId를 키로 하는 권한 맵 생성
  const roleMap = roles.reduce((acc, role) => {
    acc[role.moduleId] = role;
    return acc;
  }, {});

  // PATH 필터링
  return PATH.filter((menu) => {
    // 메인 메뉴에 children이 있는 경우, children을 먼저 필터링
    if (menu.children) {
      const filteredChildren = menu.children.filter((child) => {
        if (child.path === "groupware/common-project") return true;
        const role = roleMap[child.no];
        // 권한이 없거나 hidden이 true이거나 read 권한이 false인 경우 제외
        return role && !role.hidden && role.read;
      });

      // 필터링된 children이 있는 경우에만 메인 메뉴 포함
      if (filteredChildren.length > 0) {
        return {
          ...menu,
          children: filteredChildren,
        };
      }
      return null;
    }

    const role = roleMap[menu.no];
    return role && !role.hidden && role.read;
  })
    .filter(Boolean)
    .map((menu) => {
      // children 필터링 결과를 반영
      if (menu.children) {
        const filteredChildren = menu.children.filter((child) => {
          const role = roleMap[child.no];
          return role && !role.hidden && role.read;
        });

        return {
          ...menu,
          children: filteredChildren,
        };
      }
      return menu;
    });
};

/**
 * 특정 경로에 대한 권한 체크
 * @param {Array} roles - 사용자 권한 배열
 * @param {number} moduleId - 체크할 모듈 ID (path.js의 no 필드)
 * @param {string} action - 체크할 액션 ('create', 'read', 'update', 'delete')
 * @returns {boolean} 권한 여부
 */
export const checkPermission = (roles, moduleId, action = "read") => {
  if (!roles || !Array.isArray(roles) || !moduleId) {
    return false;
  }

  const role = roles.find((r) => r.moduleId === moduleId);
  return role && !role.hidden && role[action];
};

/**
 * 경로로 모듈 ID 찾기
 * @param {string} path - 확인할 경로
 * @returns {number|null} 모듈 ID 또는 null
 */
export const getModuleIdByPath = (path) => {
  for (const menu of PATH) {
    if (menu.children) {
      for (const child of menu.children) {
        if (child.path === path) {
          return child.no;
        }
      }
    }
    if (menu.path === path) {
      return menu.no;
    }
  }
  return null;
};
