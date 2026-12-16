import { useState } from "react";
import { DeckGL, H3HexagonLayer } from "deck.gl";
import { Map } from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";
import { useHexes, Indicator, Cell } from "@/hooks/use-hexes";
import { riskLevel, RISK_RGB, RISK_RANGES, RISK_STYLE } from "@/lib/risk";
import { LIGHT, SATELLITE } from "./basemaps";
import { INDICATORS, indicatorLabel } from "@/lib/indicators";

const VIEWS = {
  World: { longitude: 40, latitude: 25, zoom: 1.8 },
  India: { longitude: 75, latitude: 22, zoom: 5 },
  USA: { longitude: -102, latitude: 34, zoom: 5 },
  Brazil: { longitude: -54, latitude: -15, zoom: 4.5 },
};

type Props = {
  indicator?: Indicator;
  onIndicatorChange?: (i: Indicator) => void;
};

export default function HexMap({
  indicator: controlled,
  onIndicatorChange,
}: Props) {
  const [internal, setInternal] = useState<Indicator>("water_stress");
  const indicator = controlled ?? internal;
  const setIndicator = (i: Indicator) => {
    setInternal(i);
    onIndicatorChange?.(i);
  };
  const [basemap, setBasemap] = useState<"light" | "satellite">("light");
  const [viewState, setViewState] = useState<any>({
    ...VIEWS.India,
    pitch: 0,
    bearing: 0,
  });
  const { data: cells = [], isLoading, error } = useHexes(indicator);

  const layer = new H3HexagonLayer<Cell>({
    id: "hexes",
    data: cells,
    pickable: true,
    extruded: false,
    opacity: 0.8,
    stroked: true,
    getLineColor: [255, 255, 255],
    lineWidthMinPixels: 0.5,
    getHexagon: (d) => d.h3,
    getFillColor: (d) => RISK_RGB[riskLevel(d.score)],
  });

  return (
    <div className="relative h-full min-h-[500px] overflow-hidden rounded-lg border border-line">
      <DeckGL
        viewState={viewState}
        onViewStateChange={(e) => setViewState(e.viewState)}
        controller
        layers={[layer]}
        getTooltip={({ object }: { object?: Cell }) =>
          object &&
          `${indicatorLabel(indicator)}: ${Math.round(object.score)} (${riskLevel(object.score)})`
        }
      >
        <Map mapStyle={basemap === "light" ? LIGHT : SATELLITE} />
      </DeckGL>

      {/* Controls */}
      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-2">
        <select
          className="rounded-md border border-line bg-white px-2 py-1 text-sm"
          value={indicator}
          onChange={(e) => setIndicator(e.target.value as Indicator)}
        >
          {INDICATORS.map((i) => (
            <option key={i.value} value={i.value}>
              {i.label}
            </option>
          ))}
        </select>
        {Object.entries(VIEWS).map(([name, v]) => (
          <button
            key={name}
            className="rounded-md border border-line bg-white px-2 py-1 text-sm hover:bg-page"
            onClick={() => setViewState({ ...viewState, ...v })}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="absolute right-3 top-3 flex overflow-hidden rounded-md border border-line bg-white text-sm">
        {(["light", "satellite"] as const).map((b) => (
          <button
            key={b}
            className={`px-3 py-1 capitalize ${basemap === b ? "bg-brand text-white" : ""}`}
            onClick={() => setBasemap(b)}
          >
            {b}
          </button>
        ))}
      </div>

      {/* Legend: color + number + word, never color alone */}
      <div className="absolute bottom-3 left-3 rounded-md border border-line bg-white p-2 text-xs">
        <div className="mb-1 text-muted">Risk score (0-100)</div>
        <div className="flex gap-1">
          {RISK_RANGES.map(({ level, range }) => (
            <span
              key={level}
              className={`rounded px-2 py-1 ${RISK_STYLE[level]}`}
            >
              {level} {range}
            </span>
          ))}
        </div>
      </div>

      {isLoading && (
        <div className="absolute inset-x-0 top-14 text-center text-sm text-muted">
          Loading hexagons…
        </div>
      )}
      {error && (
        <div className="absolute inset-x-0 top-14 text-center text-sm text-accent">
          Could not load map data.
        </div>
      )}
      <div className="absolute bottom-1 right-2 text-[10px] text-muted">
        Demo data · © CARTO © OpenStreetMap · Esri
      </div>
    </div>
  );
}
