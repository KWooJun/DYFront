/*
 * @typedef {object} pathType
 * @property {string} [text]
 * @property {string} [path]
 * @property {pathType[]} [children]
 * @property {number} [no]
 */

const MAIN = {
  "master-data": "/master-data",
};

export const PATH = [
  {
    text: "기준정보",
    path: MAIN["master-data"],
    children: [
      {
        no: 1,
        text: "공통코드",
        path: `${MAIN["master-data"]}/common-code`,
      },
      {
        no: 11,
        text: "고객사 등록",
        path: `${MAIN["master-data"]}/customer`,
      },
      {
        no: 12,
        text: "매입처 등록",
        path: `${MAIN["master-data"]}/supplier`,
      },
    ],
  },

  {
    text: "시스템",
    path: MAIN.system,
    children: [
      {
        no: 53,
        text: "사용자 등록",
        path: `${MAIN.system}/user`,
      },
      {
        no: 54,
        text: "사용자 그룹권한 관리",
        path: `${MAIN.system}/user-role`,
      },
      {
        no: 51,
        text: "그룹 등록",
        path: `${MAIN.system}/group`,
      },
      {
        no: 52,
        text: "그룹 권한 설정",
        path: `${MAIN.system}/group-role`,
      },
      {
        no: 55,
        text: "시스템 보안",
        path: `${MAIN.system}/security`,
      },
      {
        no: 56,
        text: "사용이력 관리",
        path: `${MAIN.system}/login-history`,
      },
      {
        no: 57,
        text: "사용자 개인 관리",
        path: `${MAIN.system}/profile`,
      },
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
