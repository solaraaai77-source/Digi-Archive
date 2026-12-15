export type Brand =
  | 'Canon'
  | 'Nikon'
  | 'Sony'
  | 'Casio'
  | 'Fujifilm'
  | 'Olympus'
  | 'Panasonic'
  | 'Kodak'
  | 'Samsung'
  | 'Ricoh'
  | 'Pentax'
  | 'Sanyo';

export type ColorToneId = 'warm-soft' | 'vivid-crisp' | 'cool-fresh' | 'film-natural';

export type PriceTierId = 'under-10' | '10-to-20' | 'over-20' | 'unverified';

export type PurposeId = 'portrait' | 'landscape' | 'daily';

export type BodyColorId =
  | 'silver'
  | 'black'
  | 'white'
  | 'pink-red'
  | 'blue-green'
  | 'gold-bronze';

export type PageId = 'home' | 'camera' | 'compare' | 'guide';

export type YearRangeId = 'all' | '1999-2002' | '2003-2005' | '2006-2008' | '2009-2012';

export type SvgVariantId =
  | 'compact-classic'
  | 'slim-metal'
  | 'slider-cover'
  | 'prosumer-grip'
  | 'aa-entry'
  | 'swivel-body'
  | 'dual-lens'
  | 'wedge-mju'
  | 'rugged-tough'
  | 'travel-zoom'
  | 'pistol-xacti'
  | 'dual-lcd'
  | 'retro-prime'
  | 'mini-mint'
  | 'square-swivel';

export interface CameraModel {
  id: string;
  brand: Brand;
  series: string;
  name: string;
  altName: string;
  releaseYear: number;
  megapixels: string;
  megapixelsNum: number;
  sensorCategory: 'CCD' | 'CMOS';
  sensorType: string;
  sensorSize: string;
  opticalZoom: string;
  lensEquiv: string;
  aperture: string;
  memoryCard: string;
  battery: string;
  weight: string;
  priceTier: PriceTierId;
  usedPriceMin: number | null;
  usedPriceLabel: string;
  colorTone: ColorToneId;
  colorToneLabel: string;
  bodyColorCategory: BodyColorId;
  bodyColorLabel: string;
  isUltraSlim: boolean;
  isUniqueDesign: boolean;
  isBeginnerPick: boolean;
  purposes: PurposeId[];
  dateStamp: string;
  featured: boolean;
  summary: string;
  colorCharacteristics: string;
  highlights: string[];
  pros: string[];
  cons: string[];
  buyingCheckPoint: string;
  infoSourceName: string;
  infoSourceUrl: string;
  photoSrc?: string;
  svgVariant: SvgVariantId;
  lensLabel: string;
  bodyColorHex: string;
}

export interface ColorToneInfo {
  id: ColorToneId;
  title: string;
  subtitle: string;
  description: string;
  recommendedBrands: string;
  swatches: string[];
  cssFilter: string;
  tintOverlay: string;
  sampleDate: string;
}

export interface PurposeInfo {
  id: PurposeId;
  title: string;
  lead: string;
  criteria: string;
}

export const BRANDS: Brand[] = [
  'Canon',
  'Nikon',
  'Sony',
  'Casio',
  'Fujifilm',
  'Olympus',
  'Panasonic',
  'Kodak',
  'Samsung',
  'Ricoh',
  'Pentax',
  'Sanyo',
];

export const BRAND_SERIES_GUIDE: Record<Brand, string> = {
  Canon: 'IXUS · IXY · PowerShot',
  Nikon: 'COOLPIX',
  Sony: 'Cyber-shot',
  Casio: 'EXILIM',
  Fujifilm: 'FinePix',
  Olympus: 'Camedia · μ(mju) · FE · XZ',
  Panasonic: 'LUMIX',
  Kodak: 'DC · EasyShare',
  Samsung: 'Digimax · NV · ST · WB · EX · MV',
  Ricoh: 'Caplio · GR Digital · CX',
  Pentax: 'Optio',
  Sanyo: 'Xacti · DSC',
};

export const BODY_COLORS: { id: BodyColorId; label: string; hex: string }[] = [
  { id: 'silver', label: '실버 / 메탈릭', hex: '#D4D7DC' },
  { id: 'black', label: '블랙 / 다크 그레이', hex: '#2F3338' },
  { id: 'white', label: '화이트 / 크림', hex: '#F3F1EC' },
  { id: 'pink-red', label: '핑크 / 레드', hex: '#E5AEB8' },
  { id: 'blue-green', label: '블루 / 그린', hex: '#8FB7D3' },
  { id: 'gold-bronze', label: '샴페인 골드 / 브론즈', hex: '#C7AF94' },
];

export const YEAR_RANGES: { id: YearRangeId; label: string }[] = [
  { id: 'all', label: '전체 연도 (1999~2011)' },
  { id: '1999-2002', label: '1999~2002년 (초기형)' },
  { id: '2003-2005', label: '2003~2005년 (중반기)' },
  { id: '2006-2008', label: '2006~2008년 (전성기)' },
  { id: '2009-2012', label: '2009~2011년 (후기형)' },
];

export const COLOR_TONES: ColorToneInfo[] = [
  {
    id: 'warm-soft',
    title: '따뜻하고 부드러운 색감',
    subtitle: 'Warm & Soft Tone',
    description:
      '노을빛처럼 포근한 옐로우·피치 톤이 감돌아 인물 피부 표현이 화사하고 하이라이트가 부드럽게 번지는 레트로 감성입니다.',
    recommendedBrands: 'Canon IXY · Casio EXILIM · Kodak EasyShare',
    swatches: ['#F3D5C0', '#E8A598', '#D99B66', '#6F4E37'],
    cssFilter: 'sepia(0.24) saturate(1.08) contrast(0.95) brightness(1.04)',
    tintOverlay: 'rgba(244, 198, 170, 0.16)',
    sampleDate: "'05 09 14",
  },
  {
    id: 'vivid-crisp',
    title: '선명하고 쨍한 색감',
    subtitle: 'Vivid & Crisp Tone',
    description:
      '맑은 날의 푸른 하늘과 원색 피사체를 높은 대비로 선명하게 담아내어 별도 보정 없이도 또렷한 인상을 남깁니다.',
    recommendedBrands: 'Olympus μ · Samsung NV · Kodak Color Science',
    swatches: ['#2F6690', '#D96B43', '#E3B23C', '#2E231D'],
    cssFilter: 'contrast(1.18) saturate(1.28) brightness(1.01)',
    tintOverlay: 'rgba(47, 102, 144, 0.06)',
    sampleDate: "'06 07 22",
  },
  {
    id: 'cool-fresh',
    title: '차갑고 청량한 색감',
    subtitle: 'Cool & Fresh Tone',
    description:
      '은은한 시안(Cyan)과 블루 톤이 감돌아 2000년대 도쿄 스냅이나 여름날 오후처럼 투명하고 서늘한 분위기를 만들어 줍니다.',
    recommendedBrands: 'Sony Cyber-shot T · Nikon COOLPIX S · LUMIX FX',
    swatches: ['#A8CAD6', '#6C91A1', '#D6DFE2', '#3B4A54'],
    cssFilter: 'saturate(0.92) contrast(1.05) hue-rotate(6deg) brightness(1.02)',
    tintOverlay: 'rgba(155, 200, 222, 0.18)',
    sampleDate: "'07 08 03",
  },
  {
    id: 'film-natural',
    title: '필름처럼 자연스러운 색감',
    subtitle: 'Filmic & Natural Tone',
    description:
      '과장되지 않은 차분한 계조와 자연스러운 입자감으로 일상 기록과 흑백·크롬 톤 촬영 모두에 깊은 여운을 남깁니다.',
    recommendedBrands: 'Fujifilm FinePix F · Ricoh GR Digital · LUMIX LX',
    swatches: ['#8A9A7B', '#C9B99B', '#9E6B55', '#3A322D'],
    cssFilter: 'sepia(0.12) contrast(1.06) saturate(0.96) brightness(0.99)',
    tintOverlay: 'rgba(195, 185, 160, 0.12)',
    sampleDate: "'06 11 19",
  },
];

export const PURPOSES: PurposeInfo[] = [
  {
    id: 'portrait',
    title: '인물 사진',
    lead: '피부 톤이 화사하고 역광·실내 플래시 촬영에서 자연스러운 인물을 담고 싶을 때',
    criteria: '얼굴 인식, 부드러운 하이라이트, 밝은 조리개 중심 추천',
  },
  {
    id: 'landscape',
    title: '풍경 사진',
    lead: '여행지의 넓은 하늘과 건축물을 쨍한 발색과 디테일로 선명하게 기록하고 싶을 때',
    criteria: '23~28mm 광각 화각, 고배율 줌, 높은 색 재현력 중심 추천',
  },
  {
    id: 'daily',
    title: '일상 사진',
    lead: '주머니나 작은 가방에 매일 넣고 다니며 가벼운 스냅과 카페 일상을 남기고 싶을 때',
    criteria: '가벼운 휴대성, 빠른 기동성, 일상 스냅 균형감 중심 추천',
  },
];

export const PRICE_TIERS: { id: PriceTierId | 'all'; label: string }[] = [
  { id: 'all', label: '전체 가격대' },
  { id: 'under-10', label: '10만 원 이하' },
  { id: '10-to-20', label: '10~20만 원대' },
  { id: 'over-20', label: '20만 원 이상' },
  { id: 'unverified', label: '정보 확인 필요' },
];

export const GLOSSARY_TERMS = [
  {
    term: '유효 화소수 (Megapixels)',
    summary: '이미지를 구성하는 점(픽셀)의 개수입니다.',
    detail:
      '빈티지 디카에서는 130만~800만 화소가 초기·중반기 주류이며, 화소가 낮을수록 거칠고 포근한 레트로 질감이, 1,000만 화소 이상일수록 또렷한 풍경 묘사가 살아납니다.',
  },
  {
    term: '조리개 값 (f값 / Aperture)',
    summary: '렌즈가 빛을 받아들이는 구멍의 크기입니다.',
    detail:
      'f/1.8이나 f/2.8처럼 숫자가 작을수록 빛을 많이 받아 어두운 실내에서도 흔들림이 적고 배경이 부드럽게 흐려집니다.',
  },
  {
    term: '35mm 환산 화각 (mm)',
    summary: '필름 카메라 기준으로 렌즈가 담아내는 시야의 넓이입니다.',
    detail:
      '21~28mm는 넓은 풍경·실내에 알맞은 광각, 35~38mm는 눈으로 보는 것과 비슷한 스냅 표준 화각, 100mm 이상은 먼 피사체를 당겨 찍는 망원 영역입니다.',
  },
  {
    term: '광학 줌 vs 디지털 줌',
    summary: '렌즈가 물리적으로 움직여 확대하는 것이 광학 줌입니다.',
    detail:
      '광학 줌(2x~12.5x)은 화질 저하 없이 확대되지만, 디지털 줌은 화면을 강제로 크롭해 화질이 거칠어지므로 가급적 광학 줌 범위 내에서 촬영하는 것이 좋습니다.',
  },
];

export const SENSOR_COMPARISON_ROWS = [
  {
    label: '신호 처리 방식',
    ccd: '픽셀별 전하를 아날로그로 일괄 전송해 변환',
    cmos: '각 픽셀마다 증폭기·회로가 내장되어 개별 처리',
  },
  {
    label: '색감 및 계조 특징',
    ccd: '깊고 진득한 원색 발색, 햇살 아래 부드러운 하이라이트',
    cmos: '맑고 깔끔한 현대적 색감, 넓은 명암 표현력',
  },
  {
    label: '야간 / 고감도 노이즈',
    ccd: 'ISO 400 이상에서 필름 입자 같은 거친 노이즈 발생 (빈티지 매력)',
    cmos: '고감도에서도 노이즈 억제가 뛰어나 야간 촬영에 유리',
  },
  {
    label: '배터리 소모 및 발열',
    ccd: '전력 소모가 비교적 크고 연속 촬영 시 다소 느림',
    cmos: '저전력 구동이 가능하며 연사 및 풀HD 동영상에 강함',
  },
  {
    label: '대표 탑재 시기',
    ccd: '1990년대 후반 ~ 2010년대 초 빈티지 콤팩트 디카 주력',
    cmos: '2009년 이후 고감도 이면조사 콤팩트 및 최신 미러리스 주력',
  },
];
