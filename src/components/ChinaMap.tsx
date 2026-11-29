import { chinaMapPaths, chinaMapViewBox } from "../data/chinaMapPaths";

type ChinaMapProps = {
  active: string;
  onSelect: (name: string) => void;
  onOpen: (name: string) => void;
};

export function ChinaMap({ active, onSelect, onOpen }: ChinaMapProps) {
  return (
    <svg
      className="china-map-svg"
      viewBox={chinaMapViewBox}
      role="img"
      aria-label="中国地图，点击省份进入考试院官网"
    >
      <defs>
        <linearGradient id="chinaLand" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff7ed" />
          <stop offset="100%" stopColor="#ffedd5" />
        </linearGradient>
      </defs>

      {chinaMapPaths.map((province) => {
        const isActive = province.name === active;
        return (
          <path
            key={province.name}
            d={province.d}
            className={isActive ? "china-province active" : "china-province"}
            fill={isActive ? "#fde047" : "url(#chinaLand)"}
            stroke={isActive ? "#ea580c" : "#fb923c"}
            strokeWidth={isActive ? 2.2 : 1.1}
            onMouseEnter={() => onSelect(province.name)}
            onClick={() => {
              onSelect(province.name);
              onOpen(province.name);
            }}
          >
            <title>{province.name}</title>
          </path>
        );
      })}
    </svg>
  );
}
