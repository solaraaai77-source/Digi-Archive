import { type PageId } from '../data/cameras';
import { PixelCameraIcon, PixelStarIcon, RetroWebBadges } from './PixelIcons';

interface FooterProps {
  activePage: PageId;
  onNavigatePage: (page: PageId) => void;
  totalCount: number;
}

const REFERENCE_SOURCES = [
  {
    name: 'Canon Camera Museum',
    url: 'https://global.canon/en/c-museum/',
  },
  {
    name: 'Nikon Imaging',
    url: 'https://imaging.nikon.com/',
  },
  {
    name: 'Sony Cyber-shot',
    url: 'https://www.sony.com/electronics/cyber-shot-compact-cameras',
  },
  {
    name: 'Casio Official',
    url: 'https://www.casio.com/',
  },
  {
    name: 'Fujifilm Global',
    url: 'https://www.fujifilm.com/',
  },
  {
    name: 'Olympus Global',
    url: 'https://www.olympus-global.com/',
  },
  {
    name: 'Panasonic Global (LUMIX / Sanyo 통합 아카이브)',
    url: 'https://www.panasonic.com/',
  },
  {
    name: 'Kodak Official',
    url: 'https://www.kodak.com/',
  },
  {
    name: 'Samsung Official',
    url: 'https://www.samsung.com/',
  },
  {
    name: 'Ricoh Imaging / Pentax History',
    url: 'https://www.ricoh-imaging.co.jp/english/pentax/pentaxhistory/',
  },
  {
    name: 'DPReview Camera Database (전 브랜드·Sanyo 포함 사양 검증)',
    url: 'https://www.dpreview.com/products',
  },
];

const AI_IMAGE_LIST = [
  {
    file: 'hero_digicam_collection_1797342966487.jpg',
    purpose: '메인 영역(HOME) 순백색 배경의 실버·화이트·연분홍·연한 하늘색 빈티지 디카 5종 컬렉션 이미지',
  },
  {
    file: 'tone_warm_soft_v2_1797345473421.jpg',
    purpose: '색감별 카메라 추천(따뜻하고 부드러운 색감) 실제 촬영 샘플이 아닌 AI 생성 색감 예시 (딸기 케이크·연분홍 꽃)',
  },
  {
    file: 'tone_vivid_crisp_v2_1797345473711.jpg',
    purpose: '색감별 카메라 추천(선명하고 쨍한 색감) 실제 촬영 샘플이 아닌 AI 생성 색감 예시 (잔디밭·빨간 빈티지 자전거)',
  },
  {
    file: 'tone_cool_fresh_v2_1797345475361.jpg',
    purpose: '색감별 카메라 추천(차갑고 청량한 색감) 실제 촬영 샘플이 아닌 AI 생성 색감 예시 (푸른빛 일본 주택가 골목길)',
  },
  {
    file: 'tone_film_natural_v2_1797345474616.jpg',
    purpose: '색감별 카메라 추천(필름처럼 자연스러운 색감) 실제 촬영 샘플이 아닌 AI 생성 색감 예시 (일본 밤거리·아날로그 입자)',
  },
  {
    file: 'cam_canon_pocket_1797336578071.jpg',
    purpose: 'Canon IXY Digital 55 기종 사진첩·비교표·상세정보용 제품 이미지',
  },
  {
    file: 'cam_fuji_classic_1797336578814.jpg',
    purpose: 'Canon IXY Digital 800 IS 기종 사진첩·비교표·상세정보용 제품 이미지',
  },
  {
    file: 'cam_sony_slider_1797336577809.jpg',
    purpose: 'Sony Cyber-shot DSC-T70 기종 사진첩·비교표·상세정보용 제품 이미지',
  },
  {
    file: 'cam_olympus_bronze_1797336579255.jpg',
    purpose: 'Fujifilm FinePix F31fd 기종 사진첩·비교표·상세정보용 제품 이미지',
  },
];

export function Footer({ activePage, onNavigatePage, totalCount }: FooterProps) {
  const svgCount = Math.max(0, totalCount - 4);

  return (
    <footer className="bg-[#F8FAFC] px-3.5 sm:px-6 py-6 sm:py-7 text-sm md:text-xs text-ink space-y-6 border-t-2 border-win-border w-full min-w-0">
      {/* 2000s Web Navigation Links & Badges */}
      <div className="text-center space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1">
          <button
            type="button"
            onClick={() => onNavigatePage('home')}
            aria-current={activePage === 'home' ? 'page' : undefined}
            className={`min-h-[44px] md:min-h-0 px-2 inline-flex items-center cursor-pointer ${
              activePage === 'home' ? 'font-bold text-navy-ink underline' : 'retro-link'
            }`}
          >
            HOME
          </button>
          <span className="text-win-border" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={() => onNavigatePage('camera')}
            aria-current={activePage === 'camera' ? 'page' : undefined}
            className={`min-h-[44px] md:min-h-0 px-2 inline-flex items-center cursor-pointer ${
              activePage === 'camera' ? 'font-bold text-navy-ink underline' : 'retro-link'
            }`}
          >
            CAMERA ({totalCount})
          </button>
          <span className="text-win-border" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={() => onNavigatePage('compare')}
            aria-current={activePage === 'compare' ? 'page' : undefined}
            className={`min-h-[44px] md:min-h-0 px-2 inline-flex items-center cursor-pointer ${
              activePage === 'compare' ? 'font-bold text-navy-ink underline' : 'retro-link'
            }`}
          >
            COMPARE
          </button>
          <span className="text-win-border" aria-hidden="true">|</span>
          <button
            type="button"
            onClick={() => onNavigatePage('guide')}
            aria-current={activePage === 'guide' ? 'page' : undefined}
            className={`min-h-[44px] md:min-h-0 px-2 inline-flex items-center cursor-pointer ${
              activePage === 'guide' ? 'font-bold text-navy-ink underline' : 'retro-link'
            }`}
          >
            GUIDE
          </button>
        </div>

        {/* 2000s Small Mini Web Banner Badges */}
        <RetroWebBadges />

        {/* Pixel Camera & Twinkling Stars Decoration */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <PixelStarIcon className="w-3.5 h-3.5 animate-twinkle hidden sm:inline-block" />
          <PixelCameraIcon className="w-6 h-6 shrink-0" />
          <span className="font-pixel text-xs text-navy-ink">
            Digi Archive - Vintage Digicam Homepage
          </span>
          <PixelCameraIcon className="w-6 h-6 shrink-0 hidden sm:inline-block" />
          <PixelStarIcon className="w-3.5 h-3.5 animate-twinkle-delay hidden sm:inline-block" />
        </div>
      </div>

      {/* CREDITS Section inside Footer */}
      <div
        aria-label="CREDITS"
        className="border border-win-border bg-white p-3.5 sm:p-5 space-y-4 text-sm md:text-[11px] text-ink leading-relaxed min-w-0"
      >
        <div className="pb-2 border-b border-win-border flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-pixel text-sm md:text-sm text-navy-ink font-bold">
            ★ CREDITS
          </h2>
          <span className="text-xs md:text-[11px] text-muted">
            제작 참여 · 참고 출처 · AI 생성 이미지 안내
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 1. 내가 한 일 */}
          <div className="p-3 bg-[#FAFCFF] border border-win-border min-w-0">
            <h3 className="font-bold text-navy-ink border-b border-dashed border-win-border pb-1.5 mb-2">
              1. 내가 한 일
            </h3>
            <ul className="space-y-1.5 md:space-y-1 list-disc list-inside text-ink">
              <li>웹사이트 주제 선정 및 기획</li>
              <li>주요 기능과 화면 구성 결정</li>
              <li>디자인 참고 자료 선정 및 디자인 방향 설정</li>
              <li>프롬프트 작성 및 수정</li>
              <li>결과물 검토 및 개선 요청</li>
            </ul>
          </div>

          {/* 2. AI가 한 일 */}
          <div className="p-3 bg-[#FAFCFF] border border-win-border min-w-0">
            <h3 className="font-bold text-navy-ink border-b border-dashed border-win-border pb-1.5 mb-2">
              2. AI가 한 일
            </h3>
            <ul className="space-y-1.5 md:space-y-1 list-disc list-inside text-ink">
              <li>ChatGPT를 활용한 기획 및 프롬프트 작성 보조</li>
              <li>Google AI Studio(Gemini)를 활용한 웹사이트 코드 생성</li>
              <li>웹사이트 디자인 및 기능 구현</li>
              <li>콘텐츠 작성 보조</li>
              <li>피드백에 따른 코드 및 디자인 수정</li>
            </ul>
          </div>
        </div>

        {/* 3. 출처 */}
        <div className="p-3 bg-white border border-win-border space-y-3 min-w-0">
          <h3 className="font-bold text-navy-ink border-b border-dashed border-win-border pb-1.5">
            3. 출처
          </h3>

          <div className="min-w-0">
            <p className="font-bold text-sky-deep">
              · 카메라 제품 정보 및 사양 출처 (12개 브랜드 · 총 {totalCount}종)
            </p>
            <ul className="mt-1.5 grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-2 md:gap-y-1 pl-2">
              {REFERENCE_SOURCES.map((src) => (
                <li key={src.url} className="min-w-0 break-words">
                  <span className="text-ink font-bold md:font-normal">{src.name}: </span>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-link mobile-url-wrap break-all inline"
                  >
                    {src.url}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs md:text-[11px] text-muted pl-2 leading-relaxed">
              ※ 개별 기종 중 국내 중고 시세 또는 세부 사양이 공식적으로 확인되지 않은 항목은 임의 추정치 없이 &lsquo;정보 확인 필요&rsquo;로 표기했습니다.
            </p>
          </div>

          <div className="pt-2.5 border-t border-dashed border-win-border">
            <p className="font-bold text-sky-deep">
              · 제품 사진 및 촬영 예시 이미지 출처
            </p>
            <p className="mt-1 text-ink pl-2">
              외부 사이트나 제조사의 실제 제품 사진 및 실제 기종 촬영 샘플은 사용하지 않았으며,
              본 웹사이트에 수록된 사진형 이미지(총 9종: 메인 1종 · 색감 예시 4종 +
              제품 4종)는 Google AI Studio 이미지 생성 도구로 제작되었습니다. 색감별 추천
              이미지는 실제 카메라 촬영본이 아닌 AI로 생성한 색감 비교 예시이며, 나머지{' '}
              {svgCount}개 카메라 기종 도판은 자체 제작한 SVG 벡터 일러스트입니다.
            </p>
          </div>

          <div className="pt-2.5 border-t border-dashed border-win-border min-w-0">
            <p className="font-bold text-sky-deep">· 디자인 참고 자료 출처</p>
            <ul className="mt-1 space-y-1.5 md:space-y-1 pl-2 text-ink">
              <li>
                사용자 제공 참고 이미지 (1990년대 후반~2000년대 초반 개인
                홈페이지 레퍼런스 — 원본 URL 확인 불가/미제공)
              </li>
              <li className="min-w-0 break-words">
                Google Fonts (Silkscreen, VT323, Nanum Gothic):{' '}
                <a
                  href="https://fonts.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-link mobile-url-wrap break-all"
                >
                  https://fonts.google.com/
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 4. AI 생성 이미지 표시 */}
        <div className="p-3 bg-[#FAFCFF] border border-win-border space-y-2.5 min-w-0">
          <h3 className="font-bold text-navy-ink border-b border-dashed border-win-border pb-1.5">
            4. AI 생성 이미지 표시
          </h3>
          <p className="text-ink">
            본 사이트에서는 실제 제조사 제품 사진과 AI 생성 이미지를 혼동하지
            않도록, AI로 생성된 모든 이미지 바로 아래에{' '}
            <strong>&lsquo;AI 생성 이미지&rsquo;</strong> 문구를 명시하고
            있으며 총 {totalCount}종 중 나머지 {svgCount}개 기종은{' '}
            <strong>&lsquo;자체 제작 SVG 도판&rsquo;</strong>으로 구분 표기합니다.
            (생성 여부가 확인되지 않은 이미지는 &lsquo;확인 필요&rsquo;로 표기하는
            기준을 적용하며, 현재 수록된 이미지는 모두 생성 및 제작 출처가
            확인되었습니다.)
          </p>

          {/* Mobile Vertical List for AI Images (< 640px) */}
          <div className="sm:hidden space-y-2">
            {AI_IMAGE_LIST.map((item) => (
              <div key={item.file} className="p-2.5 bg-white border border-win-border space-y-1 min-w-0">
                <p className="font-mono text-sm text-navy-ink break-all">{item.file}</p>
                <p className="text-xs font-bold text-sky-deep">구분: AI 생성 이미지</p>
                <p className="text-sm text-ink leading-relaxed">{item.purpose}</p>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet Table (>= 640px) */}
          <div className="hidden sm:block border border-win-border bg-white overflow-x-auto">
            <table className="w-full min-w-[500px] border-collapse text-left text-[11px]">
              <thead>
                <tr className="bg-[#EEF3F8] border-b border-win-border text-navy-ink">
                  <th className="p-2 border-r border-win-border">이미지 파일명</th>
                  <th className="p-2 border-r border-win-border">구분</th>
                  <th className="p-2">사용 목적 및 위치</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-win-border">
                {AI_IMAGE_LIST.map((item) => (
                  <tr key={item.file}>
                    <td className="p-2 border-r border-win-border font-mono text-xs text-navy-ink">
                      {item.file}
                    </td>
                    <td className="p-2 border-r border-win-border font-bold text-sky-deep whitespace-nowrap">
                      AI 생성 이미지
                    </td>
                    <td className="p-2 text-ink">{item.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Price Disclaimer */}
      <div className="text-center space-y-1.5 text-xs md:text-[11px] text-muted border-t border-dashed border-win-border pt-3 leading-relaxed">
        <p>
          안내된 예상 중고 가격은 기기 상태, 구성품 유무 및 시장 시기에 따라
          달라질 수 있으며, 확인되지 않은 시세는 &lsquo;정보 확인 필요&rsquo;로 안내됩니다.
        </p>
        <p className="font-bold text-navy-ink">
          Copyright © Digi Archive. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
