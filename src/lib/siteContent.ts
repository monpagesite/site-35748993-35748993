/**
 * Site Content — 미래 부동산
 * All copy, data, and asset URLs for the marketing site
 */

export const siteContent = {
  meta: {
    title: '미래 부동산 — 서울·수도권 전문 공인중개사',
    description: '서울과 수도권 아파트·주택·상가 매매 및 임대 전문. 공인중개사 자격 보유, 투명한 거래, 주택담보대출 계산 서비스 제공.',
  },

  contact: {
    phone: '02-5678-9012',
    email: 'info@mirae-estate.com',
    address: '서울특별시 강남구 테헤란로 123, 미래빌딩 5층',
    hours: {
      weekday: '평일 09:00–18:00',
      saturday: '토요일 09:00–15:00',
      sunday: '일요일 및 공휴일 휴무',
    },
    businessNumber: '123-45-67890',
    license: '서울특별시 제2024-12345호',
  },

  hero: {
    badge: '공인중개사 자격 보유 · 투명한 거래',
    headline: '서울·수도권 부동산,\n투명하고 안전하게',
    subtext: '경험 많은 공인중개사가 아파트·주택·상가 매매와 임대를 책임지고 중개합니다. 주택담보대출 계산부터 계약까지 한 번에 해결하세요.',
    cta: {
      primary: '무료 상담 신청하기',
      secondary: '02-5678-9012로 전화하기',
    },
    operatingHours: '평일 09:00–18:00 | 토요일 09:00–15:00',
  },

  services: {
    title: '우리가 제공하는 서비스',
    items: [
      {
        id: 'property-trading',
        icon: 'Home',
        title: '매매 및 임대 중개',
        description: '서울과 수도권 전역의 아파트, 주택, 상가 매물을 투명하게 중개합니다. 실거래가 기반 정확한 시세 분석을 제공합니다.',
      },
      {
        id: 'legal-advisory',
        icon: 'FileCheck',
        title: '법률 자문 및 계약 관리',
        description: '공인중개사 자격을 보유한 전문가가 계약서 작성부터 등기까지 법적 리스크를 최소화합니다.',
      },
      {
        id: 'loan-calculator',
        icon: 'Calculator',
        title: '주택담보대출 계산',
        description: '실시간 대출 한도와 이자를 즉시 확인하세요. 금융기관 연계로 최적의 대출 조건을 찾아드립니다.',
      },
      {
        id: 'secure-transaction',
        icon: 'Shield',
        title: '안전한 거래 보증',
        description: '거래 전 매물 확인, 권리 분석, 하자 점검까지 꼼꼼하게 진행하여 안심 거래를 보장합니다.',
      },
    ],
  },

  loanCalculator: {
    title: '주택담보대출 계산기',
    subtext: '매입 예정 부동산의 예상 대출 한도를 즉시 확인하세요.',
    fields: {
      propertyPrice: {
        label: '매물 가격 (만원)',
        placeholder: '예: 50000',
      },
      ownFunds: {
        label: '보유 자금 (만원)',
        placeholder: '예: 10000',
      },
      interestRate: {
        label: '대출 금리 (%)',
        placeholder: '예: 3.5',
      },
    },
    button: '대출 한도 계산하기',
    resultLabel: '예상 대출 한도',
    disclaimer: '※ 실제 대출 한도는 금융기관 심사 결과에 따라 달라질 수 있습니다.',
  },

  listings: {
    title: '최근 등록 매물',
    viewAll: '전체 매물 보기',
    items: [
      {
        id: 'listing-1',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
        type: '아파트',
        title: '강남구 삼성동 래미안',
        price: '12억 5천만원',
        location: '서울특별시 강남구 삼성동',
        area: '84㎡ (전용 59㎡)',
        features: ['남향', '고층', '역세권', '최근 리모델링'],
      },
      {
        id: 'listing-2',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
        type: '단독주택',
        title: '성북구 북악산 단독주택',
        price: '18억원',
        location: '서울특별시 성북구 성북동',
        area: '대지 200㎡ / 건물 150㎡',
        features: ['남향', '전원주택', '주차 3대', '정원'],
      },
      {
        id: 'listing-3',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80',
        type: '상가',
        title: '마포구 홍대입구 상가',
        price: '9억 8천만원',
        location: '서울특별시 마포구 서교동',
        area: '1층 50㎡',
        features: ['역세권', '코너 상가', '임대 중', '수익형'],
      },
    ],
  },

  trustSignals: {
    title: '신뢰할 수 있는 전문가',
    subtitle: '15년 이상의 부동산 중개 경험과 공인중개사 자격으로 안전한 거래를 보장합니다.',
    credentials: [
      {
        icon: 'Award',
        label: '공인중개사 자격',
        value: '서울시 제2024-12345호',
      },
      {
        icon: 'Building2',
        label: '중개 실적',
        value: '누적 1,200건 이상',
      },
      {
        icon: 'Users',
        label: '고객 만족도',
        value: '98.5%',
      },
      {
        icon: 'TrendingUp',
        label: '평균 거래 성사율',
        value: '92%',
      },
    ],
    cta: '상담 예약하기',
  },

  contactSection: {
    title: '상담 문의',
    subtitle: '전문가와 직접 상담하시고 최적의 부동산 솔루션을 찾아보세요.',
    phone: {
      label: '전화 문의',
      number: '02-5678-9012',
      hours: '평일 09:00–18:00',
    },
    office: {
      label: '방문 상담',
      address: '서울특별시 강남구 테헤란로 123, 미래빌딩 5층',
      note: '방문 전 예약을 권장드립니다',
    },
    form: {
      title: '온라인 상담 신청',
      fields: {
        name: '이름',
        phone: '연락처',
        email: '이메일 (선택)',
        propertyType: '관심 매물 유형',
        message: '문의 내용',
      },
      propertyTypes: ['아파트 매매', '아파트 임대', '단독주택 매매', '상가 매매', '기타'],
      submit: '상담 신청하기',
      privacy: '개인정보 수집 및 이용에 동의합니다',
    },
  },

  footer: {
    tagline: '서울·수도권 부동산, 투명하고 안전하게',
    copyright: '© 2024 미래 부동산. All rights reserved.',
    links: [
      { label: '서비스', href: '#services' },
      { label: '대출 계산', href: '#loan-calculator' },
      { label: '매물 보기', href: '#listings' },
      { label: '상담 문의', href: '#contact' },
    ],
  },
} as const;

export type SiteContent = typeof siteContent;
