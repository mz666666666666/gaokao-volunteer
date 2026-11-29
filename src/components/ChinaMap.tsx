/** 简化中国地图：轮廓 + 省份锚点，点击跳转考试院 */

type Point = { x: number; y: number };

/** viewBox 0 0 560 470 内的省份大致位置 */
export const provinceMapPoints: Record<string, Point> = {
  新疆: { x: 118, y: 168 },
  西藏: { x: 148, y: 278 },
  青海: { x: 198, y: 228 },
  甘肃: { x: 238, y: 198 },
  宁夏: { x: 268, y: 198 },
  内蒙古: { x: 298, y: 148 },
  黑龙江: { x: 428, y: 88 },
  吉林: { x: 428, y: 128 },
  辽宁: { x: 408, y: 158 },
  北京: { x: 358, y: 158 },
  天津: { x: 372, y: 172 },
  河北: { x: 348, y: 188 },
  山西: { x: 318, y: 198 },
  陕西: { x: 288, y: 228 },
  山东: { x: 378, y: 208 },
  河南: { x: 338, y: 238 },
  江苏: { x: 398, y: 248 },
  安徽: { x: 368, y: 258 },
  上海: { x: 418, y: 268 },
  浙江: { x: 398, y: 288 },
  湖北: { x: 338, y: 278 },
  重庆: { x: 298, y: 288 },
  四川: { x: 258, y: 278 },
  湖南: { x: 328, y: 308 },
  江西: { x: 358, y: 308 },
  福建: { x: 388, y: 328 },
  贵州: { x: 288, y: 318 },
  云南: { x: 238, y: 338 },
  广西: { x: 298, y: 348 },
  广东: { x: 348, y: 358 },
  海南: { x: 318, y: 408 },
  台湾: { x: 418, y: 358 },
};

type ChinaMapProps = {
  active: string;
  onSelect: (name: string) => void;
  onOpen: (name: string) => void;
};

export function ChinaMap({ active, onSelect, onOpen }: ChinaMapProps) {
  return (
    <svg
      className="china-map-svg"
      viewBox="0 0 560 470"
      role="img"
      aria-label="中国地图，点击省份进入考试院官网"
    >
      <defs>
        <linearGradient id="mapFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff7ed" />
          <stop offset="100%" stopColor="#ffedd5" />
        </linearGradient>
      </defs>

      {/* 简化中国大陆轮廓 */}
      <path
        className="china-outline"
        d="M145 95 L175 70 L250 55 L320 48 L390 55 L455 70 L490 95 L505 130 L495 165 L470 155 L450 120 L420 100 L395 115 L375 95 L340 105 L300 90 L270 110 L230 100 L200 120 L170 115 L145 95 Z
           M145 95 L130 140 L115 190 L125 240 L145 280 L160 320 L185 350 L210 375 L240 390 L270 400 L300 410 L320 430 L340 415 L360 395 L390 380 L415 360 L430 340 L445 310 L455 280 L460 250 L450 220 L430 200 L410 185 L380 175 L350 185 L320 175 L290 185 L260 200 L235 220 L210 240 L185 250 L160 230 L145 200 L135 160 L145 95 Z
           M300 410 L285 435 L310 445 L335 430 L320 410 Z"
        fill="url(#mapFill)"
        stroke="#fb923c"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* 内部分割感浅线 */}
      <path
        d="M200 150 L260 180 L300 160 L340 190 L380 170 M240 250 L300 270 L350 250 L390 290 M220 320 L280 340 L340 330"
        fill="none"
        stroke="#fdba74"
        strokeWidth="1.5"
        opacity="0.55"
      />

      {Object.entries(provinceMapPoints).map(([name, point]) => {
        if (name === "台湾") {
          return null;
        }
        const isActive = name === active;
        return (
          <g
            key={name}
            className={isActive ? "map-province active" : "map-province"}
            transform={`translate(${point.x}, ${point.y})`}
            onClick={() => {
              onSelect(name);
              onOpen(name);
            }}
            onMouseEnter={() => onSelect(name)}
            style={{ cursor: "pointer" }}
          >
            <circle
              r={isActive ? 18 : 14}
              className="map-province-dot"
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              className="map-province-text"
            >
              {name.length > 2 ? name.slice(0, 2) : name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
