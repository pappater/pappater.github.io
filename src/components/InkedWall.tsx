import { useEffect, useId, useRef } from 'react';
import { BOOKS, TOTAL_BOOK_PAGES } from '../data/sketchNotes';

interface InkedWallProps {
  activeHotspotId: string;
  onSelectHotspot: (id: string) => void;
  clearSignal: number;
  onUserDrawChange: (hasInk: boolean) => void;
  onOpenBooks: () => void;
}

export function InkedWall({
  activeHotspotId,
  onSelectHotspot,
  clearSignal,
  onUserDrawChange,
  onOpenBooks,
}: InkedWallProps) {
  const uid = useId().replace(/:/g, '');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(300, Math.floor(rect.width * dpr));
      const nextH = Math.max(300, Math.floor(rect.height * dpr));
      if (canvas.width !== nextW) canvas.width = nextW;
      if (canvas.height !== nextH) canvas.height = nextH;
    };
    resize();
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(resize);
    });
    ro.observe(canvas.parentElement ?? canvas);
    return () => {
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (clearSignal === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    onUserDrawChange(false);
  }, [clearSignal, onUserDrawChange]);

  const drawSegment = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const x = (clientX - rect.left) * dpr;
    const y = (clientY - rect.top) * dpr;

    if (!lastPtRef.current) {
      lastPtRef.current = { x, y };
      return;
    }

    ctx.save();
    ctx.strokeStyle = '#090A08';
    ctx.lineWidth = 2.6 * dpr;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPtRef.current.x, lastPtRef.current.y);
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.restore();

    lastPtRef.current = { x, y };
    onUserDrawChange(true);
  };

  const hotspotBtn = (id: string, label: string, xPct: number, yPct: number) => {
    const active = activeHotspotId === id;
    return (
      <button
        key={id}
        type="button"
        onClick={() => onSelectHotspot(id)}
        style={{ left: `${xPct}%`, top: `${yPct}%` }}
        aria-pressed={active}
        className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 px-1.5 py-0.5 font-mono-code text-[10px] sm:text-[11px] font-bold uppercase tracking-wider border-[1.5px] border-[#090A08] transition-transform cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2 ${
          active
            ? 'bg-[#090A08] text-[#FFFFFF] scale-105'
            : 'bg-[#FFFFFF]/95 text-[#090A08] hover:bg-[#090A08] hover:text-[#FFFFFF]'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="relative w-full h-full bg-[#FFFFFF] text-[#090A08] select-none overflow-hidden">
      {/* RESPONSIVE FULL-BLEED PURE BLACK-INK SKETCHBOOK WALL (BOOK PT.1 + BOOK PT.2 + NOTES + UX) */}
      <div className="grid grid-cols-1 md:grid-cols-12 w-full h-full">
        {/* PLATE 1 (LEFT): 35 CROCODILES, BECOMING CLAY SHOE RACK, YOSSARIAN, 59.91% DHARMA, 12 NOON HERO CYCLE & ORANGE MOON */}
        <div className="md:col-span-3 order-2 md:order-1 relative border-b-2 md:border-b-0 md:border-r-2 border-[#090A08]/85">
          <svg
            viewBox="0 0 320 680"
            preserveAspectRatio="xMidYMid slice"
            className="w-full aspect-[320/680] md:aspect-auto md:h-full md:min-h-[calc(100dvh-84px)] block"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter id={`ink-a-${uid}`} x="-4%" y="-4%" width="108%" height="108%">
                <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <g filter={`url(#ink-a-${uid})`} stroke="#090A08" strokeLinecap="round" strokeLinejoin="round">
              {/* Top Cross + Blue Hillside Gate / Tea Master Glass */}
              <path d="M 48 20 L 48 92 M 22 46 L 76 46" strokeWidth="4.6" />
              <text x="14" y="132" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold" transform="rotate(-10 14 132)">
                BLUE GATE · RED BORDER
              </text>
              <text x="14" y="152" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold" transform="rotate(-10 14 152)">
                35 DWARF CROCS · 90D
              </text>

              {/* Capped Street Head */}
              <path d="M 36 188 C 40 162, 80 162, 86 188 L 106 188 L 84 198 C 84 228, 40 230, 36 198 Z" strokeWidth="3" />
              <circle cx="54" cy="194" r="4.5" strokeWidth="2.2" />
              <circle cx="70" cy="194" r="4.5" strokeWidth="2.2" />
              <path d="M 36 203 C 48 204, 56 214, 52 228 L 36 221 Z" fill="#090A08" />

              {/* Framed Column (Book 2 Opening): 4-ROW SHOE RACK & BECOMING CLAY + 7 MOVING OBJECTS */}
              <path d="M 122 14 L 120 384 M 300 10 L 304 386" strokeWidth="2.8" />
              <path d="M 134 32 L 290 32 M 134 52 L 290 52 M 134 72 L 290 72 M 134 92 L 290 92" strokeWidth="2" />
              <circle cx="242" cy="72" r="8" fill="#090A08" />
              <text x="134" y="114" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                ROW 3 SHOE · JUST CLAY
              </text>

              {/* Crowned Box: BECOMING CLAY / TEA FACTORY / 7 MOVING OBJECTS */}
              <rect x="138" y="126" width="148" height="88" strokeWidth="3" />
              <path d="M 184 160 L 190 134 L 204 148 L 214 132 L 224 148 L 238 134 L 244 160 Z" strokeWidth="2.6" />
              <text x="148" y="192" fill="#090A08" stroke="none" className="font-sans-ui text-[18px] font-black tracking-tight">
                CLAY · 7 OBJECTS
              </text>
              <text x="148" y="208" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                HYD AUG 02 · DEER FAWN
              </text>
              <path d="M 134 226 C 186 216, 246 216, 290 224 C 292 250, 210 256, 134 250 Z" fill="#090A08" />

              {/* Yossarian Wall Spider Hanging on Thread */}
              <path d="M 64 236 L 64 278" strokeWidth="1.8" strokeDasharray="3 3" />
              <circle cx="64" cy="288" r="10" fill="#090A08" />
              <circle cx="64" cy="302" r="6" fill="#090A08" />
              <path d="M 56 284 L 36 272 M 54 290 L 32 290 M 56 296 L 38 310 M 72 284 L 92 272 M 74 290 L 96 290 M 72 296 L 90 310" strokeWidth="2.2" />
              <text x="14" y="344" fill="#090A08" stroke="none" className="font-mono-code text-[13px] font-bold" transform="rotate(-10 14 344)">
                YOSSARIAN · MIST
              </text>
              <text x="14" y="366" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold" transform="rotate(-10 14 366)">
                NO KARMA · DAGMAR 1929
              </text>

              {/* 59.91% DHARMA + Iron Shield Box + Triangle S */}
              <text x="134" y="274" fill="#090A08" stroke="none" className="font-mono-code text-[14px] font-bold">
                59.91% DHARMA
              </text>
              <text x="136" y="294" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                IRON SHIELD · KOLLIDAM
              </text>
              <path d="M 134 304 L 194 300 L 194 374 L 134 374 Z" strokeWidth="2.4" />
              <path d="M 138 308 L 190 368 M 190 308 L 138 368" strokeWidth="2.2" />
              <path d="M 206 304 L 284 304 L 245 376 Z" strokeWidth="3" />
              <text x="235" y="340" fill="#090A08" stroke="none" className="font-sans-ui text-[26px] font-black">
                S
              </text>

              {/* Orange Moon Ring + Cat Head + Skeletal Figure */}
              <circle cx="268" cy="432" r="24" strokeWidth="2.6" />
              <path d="M 258 412 C 276 416, 282 444, 260 452" strokeWidth="2.4" />
              <path d="M 62 414 L 68 386 L 86 402 L 100 384 L 114 402 L 132 386 L 138 414 Z" strokeWidth="2.6" />
              <path d="M 122 456 C 122 426, 166 426, 170 456 C 186 472, 198 518, 174 548 L 198 614 L 174 618 L 154 558 L 134 618 L 112 614 L 130 544 C 108 524, 108 482, 122 456 Z" strokeWidth="3.2" />
              <path d="M 134 480 L 166 478 M 136 496 L 168 494 M 138 512 L 164 510 M 150 472 L 150 528" strokeWidth="2.2" />
              <path d="M 48 446 L 54 422 L 66 438 L 76 438 L 86 422 L 92 446 L 92 508 C 92 528, 48 528, 48 508 Z" strokeWidth="2.8" />
              <path d="M 48 476 L 92 476 M 48 492 L 92 492 M 62 476 L 62 506 M 76 476 L 76 506" strokeWidth="2" />

              <text x="196" y="482" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                ORANGE MOON
              </text>
              <text x="196" y="500" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                12 NOON CYCLE
              </text>
              <text x="196" y="518" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                3/4 ACHE · MYNA
              </text>

              {/* Hero Bicycle Bell Funnel + POOOPEEEEEEE (Book 2 Tirunelveli) + Bare Foot */}
              <path d="M 22 558 L 54 544 L 54 574 Z" strokeWidth="2.6" fill="#090A08" />
              <text x="60" y="564" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold">
                POOOPEEEEEEE
              </text>
              <text x="14" y="608" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold" transform="rotate(-10 14 608)">
                MANGO ICE CREAM · SAND
              </text>
              <path d="M 38 646 L 44 618 L 62 634 L 76 616 L 90 634 L 108 618 L 114 646 Z" strokeWidth="2.6" />
              <path d="M 204 606 L 236 606 L 234 644 C 254 648, 266 664, 246 672 L 194 672 C 186 664, 194 652, 206 646 Z" strokeWidth="2.8" />
              <path d="M 202 662 L 200 672 M 212 662 L 210 672 M 222 662 L 220 672" strokeWidth="2" />
            </g>
          </svg>
          {hotspotBtn('unconscious', '35 CROCODILES', 29, 14)}
          {hotspotBtn('becoming-clay', 'BECOMING CLAY · 7 OBJ', 70, 26)}
          {hotspotBtn('yossarian', 'YOSSARIAN · MIST', 26, 47)}
          {hotspotBtn('idiot-dharma', '59.91% DHARMA', 69, 59)}
          {hotspotBtn('tirunelveli-12', '12 NOON · ORANGE MOON', 38, 86)}
        </div>

        {/* PLATE 2 (CENTERPIECE): PAPPATER© + 215P + PT.1/PT.2 + JASMINE / HAPPY TOGETHER + SILHOUETTE + WALKMAN + 120 KMPH + PAMBAN */}
        <div className="md:col-span-5 order-1 md:order-2 relative border-b-2 md:border-b-0 md:border-r-2 border-[#090A08]/85">
          <svg
            viewBox="0 0 540 680"
            preserveAspectRatio="xMidYMid slice"
            className="w-full aspect-[540/680] md:aspect-auto md:h-full md:min-h-[calc(100dvh-84px)] block"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter id={`ink-c-${uid}`} x="-4%" y="-4%" width="108%" height="108%">
                <feTurbulence type="fractalNoise" baseFrequency="0.042" numOctaves="2" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.4" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <g filter={`url(#ink-c-${uid})`} stroke="#090A08" strokeLinecap="round" strokeLinejoin="round">
              {/* PAPPATER© INKED INSIDE THE COLLAGE + 215P / 1821 */}
              <text
                x="112"
                y="52"
                fill="#090A08"
                stroke="#090A08"
                strokeWidth="0.9"
                className="font-sans-ui text-[44px] font-black tracking-[0.06em]"
              >
                PAPPATER©
              </text>
              <path d="M 104 62 L 424 56 M 112 68 L 408 64" strokeWidth="3.4" />
              <circle cx="48" cy="44" r="20" strokeWidth="2.6" />
              <text x="34" y="49" fill="#090A08" stroke="none" className="font-mono-code text-[13px] font-bold">
                {TOTAL_BOOK_PAGES}P
              </text>
              <circle cx="492" cy="44" r="20" strokeWidth="2.6" />
              <text x="476" y="49" fill="#090A08" stroke="none" className="font-mono-code text-[13px] font-bold">
                1821
              </text>

              {/* Stacked pa / pp / at / er. block stamp */}
              <rect x="20" y="78" width="44" height="58" strokeWidth="2.4" fill="#090A08" />
              <text x="26" y="93" fill="#FFFFFF" stroke="none" className="font-mono-code text-[12px] font-bold">pa</text>
              <text x="26" y="106" fill="#FFFFFF" stroke="none" className="font-mono-code text-[12px] font-bold">pp</text>
              <text x="26" y="119" fill="#FFFFFF" stroke="none" className="font-mono-code text-[12px] font-bold">at</text>
              <text x="26" y="132" fill="#FFFFFF" stroke="none" className="font-mono-code text-[12px] font-bold">er.</text>

              {/* ARCHIVE OF A CLUELESS MAN · PT.1 + PT.2 + // */}
              <text x="76" y="96" fill="#090A08" stroke="none" className="font-sans-ui text-[17px] font-black tracking-wide">
                ARCHIVE OF A CLUELESS MAN · PT.1 + PT.2
              </text>
              <text x="76" y="116" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                /// SQUIRREL · 96M HAPPY TOGETHER · //
              </text>
              <path d="M 74 126 L 242 122 M 74 152 L 242 148" strokeWidth="2.4" />
              <path d="M 98 124 L 96 150 M 130 123 L 128 149 M 162 122 L 160 148 M 194 121 L 192 147" strokeWidth="2.2" />

              {/* Stainless Oval Jasmine Plate + 3 Knots (Book 2 p. 24) */}
              <ellipse cx="114" cy="180" rx="78" ry="20" strokeWidth="2.6" />
              <text x="54" y="185" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold">
                JASMINE · 3 KNOTS · ECR
              </text>

              {/* Diagonal Ladder: IGUAZU / NILOFAR / VEL TALKIES */}
              <g transform="rotate(20 270 220)">
                <path d="M 176 218 L 352 218 M 176 246 L 352 246" strokeWidth="2.8" />
                <path d="M 198 218 L 198 246 M 234 218 L 234 246 M 270 218 L 270 246 M 306 218 L 306 246 M 338 218 L 338 246" strokeWidth="2.4" />
                <text x="196" y="239" fill="#090A08" stroke="none" className="font-sans-ui text-[17px] font-black">
                  VEL · NILOFAR
                </text>
              </g>

              {/* CAPPED FIGURE TOP RIGHT OF CENTER + MASKED FACE */}
              <path d="M 262 84 C 276 58, 336 60, 344 92 L 368 92 L 338 104 C 334 134, 272 134, 262 84 Z" strokeWidth="2.8" />
              <path d="M 228 198 L 266 154 L 382 152 L 376 268 L 232 270 Z" strokeWidth="2.8" />
              <path d="M 256 174 L 298 174 L 274 202 L 298 220 L 264 240 Z" fill="#090A08" />
              <circle cx="338" cy="196" r="18" strokeWidth="3" />
              <circle cx="338" cy="196" r="5" fill="#090A08" />
              <path d="M 258 252 L 358 250 M 278 240 L 278 264 M 304 240 L 304 264 M 330 240 L 330 264" strokeWidth="2.4" />

              {/* Koi Fish + Cheeky Horse Head (Poikkal Kuthirai / Fakeleghorse) */}
              <path d="M 388 92 C 408 76, 448 80, 462 94 C 476 82, 496 78, 502 94 C 490 104, 476 102, 462 100 C 446 114, 408 114, 388 92 Z" strokeWidth="2.4" />
              <circle cx="406" cy="92" r="3" fill="#090A08" />
              <text x="386" y="124" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                WED :18 · NOT A BOT
              </text>

              <path d="M 388 188 C 392 162, 422 154, 452 168 L 444 134 L 464 158 L 484 134 L 488 168 C 516 176, 524 218, 492 238 C 464 252, 412 246, 392 222 C 384 210, 384 198, 388 188 Z" strokeWidth="3.2" fill="#FFFFFF" />
              <circle cx="468" cy="192" r="11" strokeWidth="2.6" />
              <circle cx="470" cy="192" r="3.5" fill="#090A08" />
              <circle cx="420" cy="202" r="9" strokeWidth="2.4" />
              <path d="M 416 198 L 416 206 M 424 198 L 424 206" strokeWidth="2.2" />
              <path d="M 402 226 L 428 226 M 410 226 L 410 236 M 420 226 L 420 236" strokeWidth="2.2" />

              {/* DOUBLE SLASH // + 193 + CENTRAL RAISED-ARMS BLACK SILHOUETTE */}
              <text x="58" y="288" fill="#090A08" stroke="none" className="font-mono-code text-[22px] font-bold" transform="rotate(-14 58 288)">
                193 //
              </text>
              <text x="128" y="274" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                CUT OFF
              </text>

              <g className="ink-sway" style={{ transformOrigin: '250px 350px' }}>
                <path
                  d="M 196 312 C 184 272, 222 244, 260 250 C 296 256, 312 288, 298 320 C 324 318, 362 292, 404 248 L 392 214 L 408 208 L 424 238 L 438 198 L 452 204 L 444 242 L 472 214 L 486 226 L 454 256 L 486 248 L 490 266 L 434 286 C 386 318, 344 356, 312 372 L 314 456 L 294 462 L 290 438 L 274 466 L 256 442 L 238 468 L 222 442 L 204 464 L 190 446 L 196 372 C 138 358, 74 334, 24 292 L 2 314 L 0 296 L 14 274 L 0 256 L 2 240 L 22 254 L 8 224 L 22 216 L 48 248 L 42 212 L 58 210 L 68 258 C 112 294, 158 318, 196 312 Z"
                  fill="#090A08"
                  stroke="none"
                />
                <circle cx="232" cy="284" r="10" fill="#FFFFFF" stroke="none" />
                <circle cx="234" cy="284" r="3.6" fill="#090A08" stroke="none" />
                <circle cx="272" cy="284" r="10" fill="#FFFFFF" stroke="none" />
                <circle cx="270" cy="284" r="3.6" fill="#090A08" stroke="none" />
                <path d="M 250 296 L 246 308 L 256 308 Z" fill="#FFFFFF" stroke="none" />
                <path d="M 254 340 L 252 442 M 204 392 L 304 388" stroke="#FFFFFF" strokeWidth="8.5" />
              </g>

              {/* NOTES + BOOK 2 ECHO: BLANK MAN / PAPER CROWN / CEYLON FM / BLINKING EYE */}
              <path d="M 326 322 L 326 400 M 302 350 L 326 332 L 350 350 M 302 372 L 326 354 L 350 372" strokeWidth="2.8" />
              <text x="330" y="424" fill="#090A08" stroke="none" className="font-sans-ui text-[26px] font-black tracking-wide">
                BLANK MAN
              </text>
              <circle cx="430" cy="368" r="20" strokeWidth="2.6" />
              <text x="415" y="374" fill="#090A08" stroke="none" className="font-mono-code text-[14px] font-bold">
                80.8
              </text>

              <text x="20" y="438" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold" transform="rotate(-8 20 438)">
                FISH TANK · CEYLON FM · FIP
              </text>
              <text x="148" y="492" fill="#090A08" stroke="none" className="font-sans-ui text-[28px] font-black tracking-tight">
                00:28 BLUES
              </text>
              <path d="M 148 504 L 310 498" strokeWidth="2.4" />

              {/* Radiating Blinking Eye */}
              <g className="ink-blink" style={{ transformOrigin: '420px 472px' }}>
                <path d="M 366 472 Q 420 442, 474 472 Q 420 502, 366 472 Z" strokeWidth="2.8" fill="#FFFFFF" />
                <circle cx="420" cy="472" r="10" strokeWidth="2.6" />
                <circle cx="420" cy="472" r="3.8" fill="#090A08" />
              </g>
              <path d="M 384 448 L 378 434 M 420 442 L 420 426 M 456 448 L 462 434 M 384 496 L 378 510 M 420 502 L 420 518 M 456 496 L 462 510" strokeWidth="2" />

              {/* BOTTOM CENTER: WALKMAN + 120 KMPH HONDA CAR + PAMBAN / FISHERMAN + DEC 01 SNAIL SPIRAL */}
              <path d="M 16 558 L 96 552 L 94 640 L 18 644 Z" strokeWidth="2.8" />
              <text x="26" y="594" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold">
                10 SONGS
              </text>
              <text x="28" y="616" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold">
                [kʁwasã]
              </text>
              <path d="M 102 644 C 110 612, 152 604, 210 616 C 228 622, 246 638, 256 648 L 96 650 Z" strokeWidth="3" fill="#FFFFFF" />
              <g className="ink-spin" style={{ transformOrigin: '136px 654px' }}>
                <circle cx="136" cy="654" r="13" strokeWidth="3" fill="#FFFFFF" />
                <path d="M 124 654 L 148 654 M 136 642 L 136 666" strokeWidth="1.8" />
              </g>
              <g className="ink-spin" style={{ transformOrigin: '216px 654px' }}>
                <circle cx="216" cy="654" r="13" strokeWidth="3" fill="#FFFFFF" />
                <path d="M 204 654 L 228 654 M 216 642 L 216 666" strokeWidth="1.8" />
              </g>

              <circle cx="304" cy="542" r="24" strokeWidth="2.6" />
              <circle cx="296" cy="538" r="3.5" fill="#090A08" />
              <circle cx="314" cy="538" r="3.5" fill="#090A08" />
              <path d="M 304 566 L 304 648 M 266 576 L 342 576" strokeWidth="2.6" />
              <ellipse cx="306" cy="652" rx="72" ry="18" strokeWidth="2.6" transform="rotate(-14 306 652)" />
              <text x="250" y="657" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold" transform="rotate(-14 250 657)">
                PAMBAN · DHANUSHKODI
              </text>
              <path d="M 244 662 L 368 640" strokeWidth="2.4" />

              {/* Snail Spiral + Dec 01 2026 */}
              <circle cx="426" cy="596" r="20" strokeWidth="2.6" />
              <path d="M 426 596 C 434 596, 436 604, 426 606 C 414 608, 412 590, 424 584 C 440 580, 444 600, 434 612" strokeWidth="2" />
              <text x="412" y="544" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold" transform="rotate(72 412 544)">
                RIP SNAIL · 2026
              </text>
            </g>
          </svg>
          {hotspotBtn('pappater', `PAPPATER© · ${TOTAL_BOOK_PAGES}P`, 50, 6)}
          {hotspotBtn('poikalkuthirai-ux', 'POIKALKUTHIRAI · KOI', 80, 21)}
          {hotspotBtn('jasmine-happy', 'JASMINE · HAPPY 96M', 24, 27)}
          {hotspotBtn('blank-man', 'வெற்று மனிதன்', 77, 60)}
          {hotspotBtn('cozy-room', '00:28 · WALKMAN', 24, 73)}
          {hotspotBtn('dizzy-sky', 'PAMBAN · ECR', 54, 92)}
          {hotspotBtn('oralis-ux', 'ORALIS · DESINGNER', 84, 84)}
        </div>

        {/* PLATE 3 (RIGHT COLUMN): STORESYNC / CRIBWATCH, IRBIT 4 ROPES & ZEVER, GHOUSE ELECTRIC POLES & BLACKBERRY/MOCKPOET, NETRAVATHI & BLIND FISH, BOOKS LIST STAMP */}
        <div className="md:col-span-4 order-3 relative">
          <svg
            viewBox="0 0 380 680"
            preserveAspectRatio="xMidYMid slice"
            className="w-full aspect-[380/680] md:aspect-auto md:h-full md:min-h-[calc(100dvh-84px)] block"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <filter id={`ink-r-${uid}`} x="-4%" y="-4%" width="108%" height="108%">
                <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" result="noise" />
                <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <g filter={`url(#ink-r-${uid})`} stroke="#090A08" strokeLinecap="round" strokeLinejoin="round">
              {/* Top Left: STORESYNC / CRIBWATCH + Eye Box */}
              <rect x="16" y="40" width="136" height="104" strokeWidth="2.6" />
              <text x="26" y="64" fill="#090A08" stroke="none" className="font-mono-code text-[13px] font-bold">
                CRIBWATCH · LAN
              </text>
              <path d="M 32 82 L 134 78" strokeWidth="2" />
              <circle cx="84" cy="108" r="18" strokeWidth="2.4" />
              <circle cx="84" cy="108" r="5" fill="#090A08" />

              {/* Top Right: Spinning Wheel 150. */}
              <g className="ink-spin" style={{ transformOrigin: '306px 76px' }}>
                <circle cx="306" cy="76" r="52" strokeWidth="2.8" />
                <circle cx="306" cy="76" r="14" strokeWidth="2.2" />
                <path d="M 254 76 L 358 76 M 306 24 L 306 128" strokeWidth="2" />
              </g>
              <text x="294" y="48" fill="#090A08" stroke="none" className="font-mono-code text-[14px] font-bold">
                150.
              </text>
              <text x="308" y="108" fill="#090A08" stroke="none" className="font-mono-code text-[14px] font-bold">
                120
              </text>

              {/* Raised Hand + Irbit 4 Ropes & Zever Oxen */}
              <path d="M 190 156 L 186 72 L 204 68 L 214 118 L 228 58 L 244 60 L 246 118 L 264 64 L 278 70 L 270 126 L 292 86 L 306 96 L 284 160 Z" strokeWidth="2.8" />
              <text x="18" y="176" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold">
                IRBIT · 4 ROPES · ZEVER OXEN
              </text>
              <text x="18" y="198" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                PON · GHOUSE POLES · RX 100
              </text>
              <text x="18" y="220" fill="#090A08" stroke="none" className="font-sans-ui text-[14px] font-black">
                BLACKBERRY · MOCKPOET
              </text>

              {/* Ghouse Electric Pole + Overhead Wires + Birds (Book 2 p. 13–18) */}
              <path d="M 38 232 L 38 334 M 14 252 L 62 252 M 18 268 L 58 268" strokeWidth="2.6" />
              <path d="M 14 252 Q 116 278, 224 254" strokeWidth="1.6" />
              <path d="M 88 264 Q 93 257, 98 264 Q 103 257, 108 264" strokeWidth="1.8" />
              <path d="M 134 256 Q 139 249, 144 256 Q 149 249, 154 256" strokeWidth="1.8" />
              <text x="72" y="302" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                YEARPROGRESS · ARTICLAY
              </text>
              <text x="72" y="318" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                KEROUAC · DISAGREE LIGHTLY
              </text>

              {/* Grinning Skull Head Right-Mid */}
              <circle cx="292" cy="264" r="42" strokeWidth="2.8" fill="#FFFFFF" />
              <circle cx="276" cy="256" r="11" strokeWidth="2.4" />
              <circle cx="276" cy="256" r="3.5" fill="#090A08" />
              <circle cx="308" cy="256" r="11" strokeWidth="2.4" />
              <circle cx="308" cy="256" r="3.5" fill="#090A08" />
              <path d="M 262 288 L 322 288 M 262 302 L 322 302 M 274 282 L 274 312 M 292 282 L 292 312 M 310 282 L 310 312" strokeWidth="2.2" />

              {/* Tall Door: Netravathi Arch + Blind Fish + Panruti & Myshkin */}
              <rect x="64" y="346" width="164" height="196" strokeWidth="2.8" fill="#FFFFFF" />
              <ellipse cx="146" cy="396" rx="32" ry="34" strokeWidth="2.8" />
              <circle cx="132" cy="388" r="7.5" strokeWidth="2.2" />
              <circle cx="160" cy="388" r="7.5" strokeWidth="2.2" />
              <path d="M 124 414 L 168 414 M 124 424 L 168 424 M 136 408 L 136 430 M 146 408 L 146 430 M 156 408 L 156 430" strokeWidth="2" />
              <rect x="82" y="446" width="128" height="22" strokeWidth="2.2" />
              <text x="88" y="461" fill="#090A08" stroke="none" className="font-mono-code text-[11px] font-bold">
                NETRAVATHI · MYSHKIN
              </text>
              <text x="84" y="489" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                MANI GOAT · BLIND FISH
              </text>
              <text x="84" y="510" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                PANRUTI · 3 RATS · KEDILAM
              </text>
              {/* Netravathi Rail Bridge Arches inside lower door margin */}
              <path d="M 74 532 Q 100 516, 126 532 Q 152 516, 178 532 Q 200 518, 218 532" strokeWidth="2" />

              {/* Coiled Wire & Wheel beside Door */}
              <path d="M 228 386 C 262 390, 270 412, 246 422 C 270 430, 274 452, 250 462 C 274 470, 278 492, 254 504 C 280 512, 286 534, 260 546" strokeWidth="2.6" />
              <circle cx="308" cy="482" r="24" strokeWidth="2.6" />
              <path d="M 284 482 L 332 482 M 308 458 L 308 506 M 291 465 L 325 499 M 325 465 L 291 499" strokeWidth="2" />

              {/* Crown + Tirukkural + Blind Fish / Nebulizer Vapour */}
              <path d="M 118 548 L 128 504 L 156 528 L 176 498 L 194 528 L 222 504 L 228 548 Z" strokeWidth="2.8" />
              <text x="234" y="550" fill="#090A08" stroke="none" className="font-mono-code text-[14px] font-bold">
                TIRUKKURAL
              </text>
              <text x="16" y="576" fill="#090A08" stroke="none" className="font-mono-code text-[12px] font-bold">
                அகழ்வாரைத் தாங்கும் நிலம்
              </text>
              <text x="16" y="596" fill="#090A08" stroke="none" className="font-mono-code text-[10px] font-bold">
                AGENTS.MD HORSES · KAATTAARRU
              </text>

              {/* Bottom-Right Toothed Black Monster Silhouette */}
              <g className="ink-twitch" style={{ transformOrigin: '290px 620px' }}>
                <path
                  d="M 176 680 C 170 622, 198 564, 256 552 C 324 538, 376 558, 378 606 C 378 626, 354 636, 318 636 C 344 642, 362 652, 366 680 Z"
                  fill="#090A08"
                  stroke="none"
                />
                <ellipse cx="308" cy="586" rx="14" ry="5" fill="#FFFFFF" stroke="none" />
                <path d="M 252 622 L 366 620 L 362 636 L 256 636 Z" fill="#FFFFFF" stroke="none" />
                <path d="M 274 620 L 274 636 M 296 620 L 296 636 M 318 620 L 318 636 M 340 620 L 340 636" stroke="#090A08" strokeWidth="2.8" />
              </g>
            </g>
          </svg>
          {hotspotBtn('storesync-crib', 'STORESYNC · CRIB', 24, 10)}
          {hotspotBtn('amare', 'IRBIT · ZEVER', 75, 22)}
          {hotspotBtn('pon-ghouse', 'PON · GHOUSE · MOCKPOET', 52, 40)}
          {hotspotBtn('netravathi-snail', 'NETRAVATHI · DEC 01 SNAIL', 38, 60)}

          {/* INKED BOOKS LIST TRIGGER INSIDE COLLAGE */}
          <button
            type="button"
            onClick={onOpenBooks}
            style={{ left: '26%', top: '91%' }}
            className="absolute z-20 -translate-x-1/2 -translate-y-1/2 px-2 py-1 bg-[#090A08] text-[#FFFFFF] border-[1.5px] border-[#090A08] font-mono-code text-[10px] sm:text-[11px] font-bold uppercase tracking-wider hover:bg-[#FFFFFF] hover:text-[#090A08] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#090A08] focus-visible:outline-offset-2"
          >
            ↓ BOOKS ({BOOKS.length} PDFs)
          </button>
        </div>
      </div>

      {/* LIVE INTERACTIVE POINTER SCRIBBLE LAYER */}
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') return;
          drawingRef.current = true;
          lastPtRef.current = null;
          drawSegment(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!drawingRef.current || e.pointerType !== 'mouse') return;
          drawSegment(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          drawingRef.current = false;
          lastPtRef.current = null;
        }}
        onPointerLeave={() => {
          drawingRef.current = false;
          lastPtRef.current = null;
        }}
        className="absolute inset-0 z-10 w-full h-full cursor-crosshair touch-pan-y"
      />
    </div>
  );
}
