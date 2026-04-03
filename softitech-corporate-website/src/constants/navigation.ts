export interface NavItem {
  title: string;
  href: string;
  children?: NavItem[];
}

export const NAVIGATION_DATA: NavItem[] = [
  {
    title: "회사소개",
    href: "/company",
    children: [
      { title: "기업개요", href: "/company/overview" },
      { title: "연혁", href: "/company/history" },
      { title: "조직도", href: "/company/organization" },
      { title: "인증/수상", href: "/company/awards" },
    ],
  },
  {
    title: "사업/서비스",
    href: "/business",
    children: [
      {
        title: "공공 SI",
        href: "/business/public-si",
        children: [
          { title: "국방", href: "/business/public-si/defense" },
          { title: "행정", href: "/business/public-si/admin" },
          { title: "교육", href: "/business/public-si/education" },
        ],
      },
      { title: "디지털 전환", href: "/business/dx" },
      { title: "시스템 구축", href: "/business/system" },
    ],
  },
  {
    title: "솔루션",
    href: "/solutions",
    children: [
      { title: "자체 솔루션", href: "/solutions/own" },
      { title: "플랫폼", href: "/solutions/platform" },
      { title: "보안", href: "/solutions/security" },
    ],
  },
  {
    title: "구축사례",
    href: "/cases",
    children: [
      { title: "산업별 사례", href: "/cases/industry" },
      { title: "프로젝트 상세", href: "/cases/project" },
    ],
  },
  {
    title: "기술/연구",
    href: "/tech",
    children: [
      { title: "기술 역량", href: "/tech/capability" },
      { title: "R&D", href: "/tech/rnd" },
      { title: "블로그", href: "/tech/blog" },
    ],
  },
  {
    title: "고객지원",
    href: "/support",
    children: [
      { title: "공지사항", href: "/support/notice" },
      { title: "FAQ", href: "/support/faq" },
      { title: "자료실", href: "/support/library" },
      { title: "문의하기", href: "/support/inquiry" },
    ],
  },
  {
    title: "채용",
    href: "/recruitment",
    children: [
      { title: "채용공고", href: "/recruitment/job" },
      { title: "복지/문화", href: "/recruitment/welfare" },
    ],
  },
];
