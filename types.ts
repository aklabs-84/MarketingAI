
export interface BusinessProfile {
  name: string;
  industry: string;
  products: string;
  targetAudience: string;
  features: string[];
}

export enum ContentType {
  BLOG = '블로그 포스팅',
  INSTAGRAM = '인스타그램 피드',
  SHORTS = '유튜브 쇼츠 대본',
}

export enum Template {
  NEW_PRODUCT = '신메뉴/신제품 출시',
  EVENT = '이벤트/할인 홍보',
  THANKS = '단골 고객 감사 인사',
  INFO = '상품/서비스 정보 제공',
}

export interface GeneratedContent {
  id: string;
  type: ContentType;
  template: Template;
  request: string;
  result: string;
  createdAt: string;
}
