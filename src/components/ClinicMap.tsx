import { useRef, useState } from 'react';
import {
  LocateFixed,
  Minus,
  Navigation,
  ParkingSquare,
  Plus,
  TrainFront,
  Trees,
} from 'lucide-react';
import { CLINIC } from '../data/clinic';

type LandmarkId = 'clinic' | 'parking' | 'transit' | 'park';

interface LandmarkInfo {
  id: LandmarkId;
  label: string;
  detail: string;
}

const LANDMARKS: Record<LandmarkId, LandmarkInfo> = {
  clinic: {
    id: 'clinic',
    label: 'Alder & Grove Dental',
    detail: '412 Alder St, Suite 2B · Entrance faces SW Alder Street',
  },
  parking: {
    id: 'parking',
    label: 'Patient Parking',
    detail: 'Free 2-hr courtyard parking · Wheelchair accessible',
  },
  transit: {
    id: 'transit',
    label: 'MAX Light Rail',
    detail: '3-minute flat walk west along SW Alder Street',
  },
  park: {
    id: 'park',
    label: 'Grove Courtyard Park',
    detail: 'Quiet shaded seating across SW Grove Ave',
  },
};

const MIN_ZOOM = 0.85;
const MAX_ZOOM = 1.65;

export function ClinicMap() {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [activeLandmark, setActiveLandmark] = useState<LandmarkId>('parking');
  const dragState = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  }>({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0,
  });

  function clampZoom(next: number) {
    return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(next.toFixed(2))));
  }

  function handleZoomIn() {
    setZoom((prev) => clampZoom(prev + 0.15));
  }

  function handleZoomOut() {
    setZoom((prev) => clampZoom(prev - 0.15));
  }

  function handleReset() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setActiveLandmark('clinic');
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('button')) return;
    dragState.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: pan.x,
      originY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragState.current.dragging) return;
    const dx = e.clientX - dragState.current.startX;
    const dy = e.clientY - dragState.current.startY;
    setPan({
      x: Math.max(-140, Math.min(140, dragState.current.originX + dx)),
      y: Math.max(-90, Math.min(90, dragState.current.originY + dy)),
    });
  }

  function handlePointerUp() {
    dragState.current.dragging = false;
  }

  const currentInfo = LANDMARKS[activeLandmark];

  function InfoIcon({ id }: { id: LandmarkId }) {
    switch (id) {
      case 'transit':
        return <TrainFront className="w-4 h-4 text-clinic-primary shrink-0" aria-hidden="true" />;
      case 'park':
        return <Trees className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />;
      case 'parking':
      case 'clinic':
      default:
        return <ParkingSquare className="w-4 h-4 text-clinic-secondary shrink-0" aria-hidden="true" />;
    }
  }

  return (
    <div className="lg:col-span-7 flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold text-clinic-secondary">
          Visit the Clinic
        </span>
        <h2 className="font-display font-semibold text-[26px] leading-[1.2] md:text-[36px] md:leading-[1.18] tracking-[-0.02em] text-clinic-ink text-balance">
          Find us on Alder Street
        </h2>
        <p className="text-[15px] leading-[1.5] text-clinic-ink-muted">
          {CLINIC.addressFull} · {CLINIC.parkingNote}
        </p>
      </div>

      <div className="bg-clinic-surface-lowest border border-clinic-outline-variant rounded-md overflow-hidden">
        <div
          className="relative h-[260px] sm:h-[340px] md:h-[390px] bg-clinic-surface-low overflow-hidden clinic-map-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <svg
            viewBox="0 0 800 440"
            className="w-full h-full transition-transform duration-200 ease-out"
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            aria-label="Interactive street map showing Alder & Grove Dental at 412 Alder Street"
          >
            <rect width="800" height="440" fill="#EFECE6" />

            {/* City blocks */}
            <rect x="40" y="30" width="180" height="120" rx="6" fill="#FAF8F5" stroke="#BEC9C6" strokeWidth="1" />
            <rect x="260" y="30" width="220" height="120" rx="6" fill="#FAF8F5" stroke="#BEC9C6" strokeWidth="1" />
            <rect
              x="520"
              y="30"
              width="240"
              height="120"
              rx="6"
              fill="#E6F4EC"
              stroke={activeLandmark === 'park' ? '#147A42' : '#BEC9C6'}
              strokeWidth={activeLandmark === 'park' ? 2 : 1}
              className="cursor-pointer"
              onClick={() => setActiveLandmark('park')}
            />
            <rect x="40" y="190" width="180" height="130" rx="6" fill="#FAF8F5" stroke="#BEC9C6" strokeWidth="1" />
            <rect
              x="260"
              y="190"
              width="220"
              height="130"
              rx="6"
              fill="#FAF8F5"
              stroke="#0F5C54"
              strokeWidth="1.5"
              className="cursor-pointer"
              onClick={() => setActiveLandmark('clinic')}
            />
            {/* Courtyard parking strip */}
            <rect
              x="278"
              y="296"
              width="184"
              height="14"
              rx="3"
              fill="#E6F4EC"
              stroke={activeLandmark === 'parking' ? '#A23E18' : '#8FD2C7'}
              strokeWidth={activeLandmark === 'parking' ? 1.5 : 1}
              className="cursor-pointer"
              onClick={() => setActiveLandmark('parking')}
            />
            <rect x="520" y="190" width="240" height="130" rx="6" fill="#FAF8F5" stroke="#BEC9C6" strokeWidth="1" />
            <rect x="40" y="355" width="720" height="65" rx="6" fill="#FAF8F5" stroke="#BEC9C6" strokeWidth="1" />

            {/* Streets */}
            <line x1="0" y1="170" x2="800" y2="170" stroke="#FFFFFF" strokeWidth="18" />
            <line x1="0" y1="338" x2="800" y2="338" stroke="#FFFFFF" strokeWidth="14" />
            <line x1="240" y1="0" x2="240" y2="440" stroke="#FFFFFF" strokeWidth="16" />
            <line x1="500" y1="0" x2="500" y2="440" stroke="#FFFFFF" strokeWidth="16" />

            {/* Street labels */}
            <text x="310" y="174" fill="#3F4947" fontFamily="Instrument Sans, sans-serif" fontSize="12" fontWeight="600">
              SW ALDER STREET
            </text>
            <text x="310" y="342" fill="#6F7977" fontFamily="Instrument Sans, sans-serif" fontSize="11">
              SW MORRISON STREET
            </text>
            <text
              x="244"
              y="110"
              fill="#6F7977"
              fontFamily="Instrument Sans, sans-serif"
              fontSize="11"
              transform="rotate(-90 244 110)"
            >
              SW 4TH AVE
            </text>
            <text
              x="504"
              y="110"
              fill="#6F7977"
              fontFamily="Instrument Sans, sans-serif"
              fontSize="11"
              transform="rotate(-90 504 110)"
            >
              SW GROVE AVE
            </text>

            {/* Park & transit */}
            <g className="cursor-pointer" onClick={() => setActiveLandmark('park')}>
              <text x="576" y="95" fill="#0F5C54" fontFamily="Instrument Sans, sans-serif" fontSize="12" fontWeight="600">
                Grove Courtyard Park
              </text>
            </g>

            <g className="cursor-pointer" onClick={() => setActiveLandmark('transit')}>
              <circle
                cx="155"
                cy="170"
                r={activeLandmark === 'transit' ? 11 : 8}
                fill="#00433D"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
              <text x="72" y="148" fill="#00433D" fontFamily="Fira Code, monospace" fontSize="11" fontWeight="500">
                MAX Light Rail (3m walk)
              </text>
            </g>

            {/* Clinic pin */}
            <g
              transform="translate(370, 222)"
              className="cursor-pointer"
              onClick={() => setActiveLandmark('clinic')}
            >
              <circle cx="0" cy="0" r="28" fill="#0F5C54" fillOpacity="0.14" />
              <path
                d="M0,-28 C-11,-28 -20,-19 -20,-8 C-20,6 0,24 0,24 C0,24 20,6 20,-8 C20,-19 11,-28 0,-28 Z"
                fill="#A23E18"
              />
              <circle cx="0" cy="-9" r="7" fill="#FFFFFF" />
            </g>

            <g className="cursor-pointer" onClick={() => setActiveLandmark('clinic')}>
              <rect x="285" y="256" width="170" height="32" rx="4" fill="#00433D" />
              <text
                x="370"
                y="276"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Instrument Sans, sans-serif"
                fontSize="12"
                fontWeight="600"
              >
                Alder &amp; Grove Dental
              </text>
            </g>
          </svg>

          {/* Map Controls */}
          <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in map"
              disabled={zoom >= MAX_ZOOM}
              className="w-9 h-9 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-clinic-ink flex items-center justify-center hover:bg-clinic-surface-low disabled:opacity-45 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out map"
              disabled={zoom <= MIN_ZOOM}
              className="w-9 h-9 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-clinic-ink flex items-center justify-center hover:bg-clinic-surface-low disabled:opacity-45 transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              aria-label="Center map on clinic"
              className="w-9 h-9 rounded-md bg-clinic-surface-lowest border border-clinic-outline-variant text-clinic-primary flex items-center justify-center hover:bg-clinic-surface-low transition-colors cursor-pointer"
            >
              <LocateFixed className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Landmark Readout */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto md:bottom-4 md:left-4 bg-clinic-surface-lowest/95 border border-clinic-outline-variant rounded-md px-3.5 py-2 flex items-center gap-2.5 max-w-[calc(100%-24px)]">
            <InfoIcon id={currentInfo.id} />
            <div className="flex flex-wrap items-center gap-x-1.5 text-xs text-clinic-ink">
              <span className="font-semibold">{currentInfo.label}</span>
              <span aria-hidden="true" className="text-clinic-outline">·</span>
              <span className="text-clinic-ink-muted">{currentInfo.detail}</span>
            </div>
          </div>
        </div>

        {/* Landmark Filter Switcher + Address Footer */}
        <div className="px-4 py-3 md:px-5 md:py-4 bg-clinic-surface-lowest border-t border-clinic-outline-variant flex flex-col gap-3">
          <div className="flex items-center gap-1.5 flex-wrap">
            {(Object.values(LANDMARKS) as LandmarkInfo[]).map((lm) => {
              const isActive = activeLandmark === lm.id;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => setActiveLandmark(lm.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-clinic-surface-variant text-clinic-primary'
                      : 'text-clinic-ink-muted hover:text-clinic-ink hover:bg-clinic-surface-low'
                  }`}
                >
                  {lm.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-clinic-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="text-[15px] font-semibold text-clinic-ink">
                Alder &amp; Grove Dental Clinic
              </span>
              <span className="font-mono text-[13px] font-medium text-clinic-ink-muted tabular-nums">
                {CLINIC.addressShort} · {CLINIC.hoursFull}
              </span>
            </div>

            <a
              href={CLINIC.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-clinic-primary text-clinic-on-primary text-sm font-semibold hover:bg-clinic-primary-container transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
