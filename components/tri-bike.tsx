import { framePoints, TT_GEOMETRY, type Pt } from "@/lib/domain/geometry";
import type { Zone } from "@/lib/catalog";

/**
 * A triathlon bike in side view, drawn from its geometry, with every TriRig zone as its own layer:
 * cockpit, arm cups, front (BTA) hydration, rear hydration and brakes. The active zone lights up.
 * Pure SVG without hooks: usable from server and client components.
 */
const g = TT_GEOMETRY;
const p = framePoints(g);
const R = g.wheelR;
const ha = (g.headAngle * Math.PI) / 180;
const up = { x: -Math.cos(ha), y: Math.sin(ha) }; // steering axis, upwards
const axisDown = { x: Math.cos(ha), y: -Math.sin(ha) };

const stemBase = { x: p.headTop.x + up.x * 28, y: p.headTop.y + up.y * 28 };
const stemEnd = { x: stemBase.x + 95, y: stemBase.y };
const padY = stemBase.y + 88;
const ext = { from: { x: stemEnd.x - 40, y: padY - 20 }, to: { x: stemEnd.x + 300, y: padY - 12 } };
const bottle = { x: stemEnd.x + 10, y: padY - 72, w: 250, h: 72 };
const saddleRear = { x: p.saddle.x - 105, y: p.saddle.y + 6 };
const betaArm = { x: saddleRear.x - 55, y: saddleRear.y - 55 };
const steerAtAxle = { x: p.headTop.x + ((g.stack - g.bbDrop) / Math.sin(ha)) * Math.cos(ha), y: g.bbDrop };
const headJoinTop = { x: p.headTop.x + axisDown.x * 22, y: p.headTop.y + axisDown.y * 22 };
const headJoinBottom = { x: p.headBottom.x - axisDown.x * 22, y: p.headBottom.y - axisDown.y * 22 };
const frontBrake = { x: p.headBottom.x + 34, y: p.headBottom.y - 30 };

const MIN_X = p.rearAxle.x - R - 40;
const MAX_X = Math.max(p.frontAxle.x + R, ext.to.x + 60) + 40;
const TOP = 820;
const BOTTOM = p.ground - 40;
export const TRI_VIEWBOX = { x: MIN_X, y: -TOP, w: MAX_X - MIN_X, h: TOP - BOTTOM };

/** Where each zone's hotspot sits, as % of the drawing box. */
const r2 = (n: number) => Math.round(n * 100) / 100;
const pct = (pt: Pt) => ({ left: r2(((pt.x - MIN_X) / TRI_VIEWBOX.w) * 100), top: r2(((TOP - pt.y) / TRI_VIEWBOX.h) * 100) });
export const ZONE_ANCHOR: Record<Zone, { left: number; top: number }> = {
  cockpit: pct({ x: stemEnd.x - 20, y: stemBase.y - 6 }),
  apoyabrazos: pct({ x: stemBase.x + 10, y: padY + 14 }),
  delantera: pct({ x: bottle.x + bottle.w * 0.6, y: bottle.y }),
  trasera: pct({ x: betaArm.x - 40, y: betaArm.y + 70 }),
  frenos: pct(frontBrake),
};

const f = (n: number) => Math.round(n * 10) / 10;
const P = (pt: Pt) => `${f(pt.x)} ${f(-pt.y)}`;

interface Props {
  active?: Zone | null;
  className?: string;
  /** Wheels turn (honors the shared pause through .rodar). */
  spin?: boolean;
  title?: string;
}

export function TriBike({ active = null, className = "", spin = false, title }: Props) {
  const tone = (z: Zone) => ({
    stroke: active === z ? "var(--senal)" : "currentColor",
    opacity: active && active !== z ? 0.4 : 1,
    className: "capa",
  });
  const frameOpacity = active ? 0.55 : 0.9;

  const spokes = (c: Pt, n: number, r: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return <line key={i} x1={f(c.x)} y1={f(-c.y)} x2={f(c.x + Math.cos(a) * r)} y2={f(-c.y + Math.sin(a) * r)} />;
    });

  const tube = (a: Pt, b: Pt, w: number) => <path d={`M${P(a)} L${P(b)}`} strokeWidth={w} strokeLinecap="round" />;

  return (
    <svg
      viewBox={`${f(TRI_VIEWBOX.x)} ${f(TRI_VIEWBOX.y)} ${f(TRI_VIEWBOX.w)} ${f(TRI_VIEWBOX.h)}`}
      className={`block ${className}`}
      fill="none"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* ground */}
      <line x1={f(MIN_X + 30)} y1={f(-p.ground)} x2={f(MAX_X - 30)} y2={f(-p.ground)} stroke="currentColor" strokeWidth={3} strokeDasharray="14 14" opacity={0.3} />

      {/* rear disc wheel */}
      <g opacity={frameOpacity}>
        <circle cx={f(p.rearAxle.x)} cy={f(-p.rearAxle.y)} r={R - 12} fill="currentColor" fillOpacity={0.1} stroke="currentColor" strokeWidth={22} />
        <circle cx={f(p.rearAxle.x)} cy={f(-p.rearAxle.y)} r={R - 70} stroke="currentColor" strokeWidth={2} opacity={0.35} strokeDasharray="6 18" className={spin ? "rodar" : undefined} />
      </g>
      {/* front deep-section wheel */}
      <g opacity={frameOpacity}>
        <circle cx={f(p.frontAxle.x)} cy={f(-p.frontAxle.y)} r={R - 12} stroke="currentColor" strokeWidth={22} />
        <circle cx={f(p.frontAxle.x)} cy={f(-p.frontAxle.y)} r={R - 52} stroke="currentColor" strokeWidth={58} opacity={0.22} />
        <g stroke="currentColor" strokeWidth={3} opacity={0.5} className={spin ? "rodar" : undefined}>
          {spokes(p.frontAxle, 12, R - 82)}
        </g>
      </g>

      {/* drivetrain */}
      <g stroke="currentColor" opacity={frameOpacity}>
        <circle cx={0} cy={0} r={62} strokeWidth={9} />
        <path d={`M${P(p.rearAxle)} L${P({ x: 0, y: 62 })} M${P(p.rearAxle)} L${P({ x: 0, y: -62 })}`} strokeWidth={3} opacity={0.5} />
        <path d={`M0 0 L${P({ x: 125, y: -118 })}`} strokeWidth={15} strokeLinecap="round" />
      </g>

      {/* frame: aero tubes, drawn thick */}
      <g stroke="currentColor" opacity={frameOpacity}>
        {tube(p.rearAxle, p.bb, 16)}
        {tube(p.rearAxle, p.stayTop, 14)}
        {tube(p.bb, p.seatTop, 30)}
        {tube(p.topTubeRear, headJoinTop, 24)}
        {tube(p.bb, headJoinBottom, 34)}
        {tube(p.headTop, p.headBottom, 40)}
        <path d={`M${P(headJoinBottom)} Q ${P(steerAtAxle)} ${P(p.frontAxle)}`} strokeWidth={22} strokeLinecap="round" />
        {tube(p.seatTop, p.saddle, 18)}
        <path
          d={`M${P({ x: p.saddle.x - 120, y: p.saddle.y + 14 })} Q ${P({ x: p.saddle.x - 10, y: p.saddle.y - 6 })} ${P({ x: p.saddle.x + 115, y: p.saddle.y + 2 })}`}
          strokeWidth={22}
          strokeLinecap="round"
        />
      </g>

      {/* brakes + skewers */}
      <g {...tone("frenos")}>
        <rect x={f(frontBrake.x - 28)} y={f(-frontBrake.y - 22)} width={56} height={44} rx={14} fill="currentColor" stroke="none" style={{ color: active === "frenos" ? "var(--senal)" : undefined }} />
        <rect x={f(p.stayTop.x - 40)} y={f(-p.stayTop.y + 30)} width={48} height={36} rx={12} fill="currentColor" stroke="none" style={{ color: active === "frenos" ? "var(--senal)" : undefined }} />
        <circle cx={f(p.frontAxle.x)} cy={f(-p.frontAxle.y)} r={20} strokeWidth={10} />
        <circle cx={f(p.rearAxle.x)} cy={f(-p.rearAxle.y)} r={20} strokeWidth={10} />
      </g>

      {/* rear hydration: Beta-style mount + two bottles behind the saddle */}
      <g {...tone("trasera")} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${P(saddleRear)} L${P(betaArm)}`} strokeWidth={14} />
        {[1, 0].map((i) => {
          const c = { x: betaArm.x - 25 - i * 70, y: betaArm.y + 85 - i * 12 };
          return (
            <rect
              key={i}
              x={f(c.x - 34)}
              y={f(-c.y - 100)}
              width={68}
              height={200}
              rx={28}
              strokeWidth={9}
              fill="var(--fondo)"
              transform={`rotate(-22 ${f(c.x)} ${f(-c.y)})`}
            />
          );
        })}
      </g>

      {/* front (BTA) hydration between the arms */}
      <g {...tone("delantera")}>
        <rect x={f(bottle.x)} y={f(-bottle.y - bottle.h / 2)} width={bottle.w} height={bottle.h} rx={36} strokeWidth={9} fill="var(--fondo)" />
        <path d={`M${P({ x: bottle.x + bottle.w - 45, y: bottle.y + bottle.h / 2 })} l 0 -95 l 18 -12`} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* cockpit: stem, base bar, extensions */}
      <g {...tone("cockpit")} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${P(stemBase)} L${P(stemEnd)}`} strokeWidth={30} />
        <path d={`M${P(stemEnd)} L${P({ x: stemEnd.x + 90, y: stemEnd.y - 4 })} q 40 0 50 -60`} strokeWidth={20} />
        <path d={`M${P({ x: stemEnd.x - 30, y: stemEnd.y })} L${P({ x: stemEnd.x - 30, y: padY - 18 })}`} strokeWidth={18} />
        <path d={`M${P(ext.from)} L${P(ext.to)} q 40 -4 52 40`} strokeWidth={14} />
      </g>

      {/* arm cups */}
      <g {...tone("apoyabrazos")} strokeLinecap="round" strokeLinejoin="round">
        <path d={`M${P({ x: stemBase.x - 70, y: padY + 40 })} Q ${P({ x: stemBase.x - 74, y: padY })} ${P({ x: stemBase.x - 40, y: padY })} L${P({ x: stemBase.x + 70, y: padY })}`} strokeWidth={20} />
      </g>
    </svg>
  );
}
