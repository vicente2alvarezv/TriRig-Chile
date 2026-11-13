/**
 * Bike frame geometry → 2D points, so the bike is drawn from real-looking numbers.
 * Units are millimetres and degrees. Origin at the bottom bracket (BB), y pointing up.
 */
export interface Geometry {
  /** Outer wheel radius (rim + tyre). */
  wheelR: number;
  chainstay: number;
  /** How far the BB sits below the axle line. */
  bbDrop: number;
  stack: number;
  reach: number;
  headAngle: number;
  seatAngle: number;
  headTube: number;
  forkOffset: number;
  seatTube: number;
}

export interface Pt {
  x: number;
  y: number;
}

export interface FramePoints {
  bb: Pt;
  rearAxle: Pt;
  frontAxle: Pt;
  headTop: Pt;
  headBottom: Pt;
  seatTop: Pt;
  /** Where the top tube meets the seat tube (a bit below seatTop). */
  topTubeRear: Pt;
  /** Where the seat stays meet the seat tube. */
  stayTop: Pt;
  saddle: Pt;
  ground: number;
  wheelbase: number;
}

const rad = (deg: number) => (deg * Math.PI) / 180;

export function framePoints(g: Geometry): FramePoints {
  const ha = rad(g.headAngle);
  const sa = rad(g.seatAngle);
  const rearAxle = { x: -Math.sqrt(g.chainstay ** 2 - g.bbDrop ** 2), y: g.bbDrop };
  const headTop = { x: g.reach, y: g.stack };
  const headBottom = { x: g.reach + g.headTube * Math.cos(ha), y: g.stack - g.headTube * Math.sin(ha) };
  // Steering axis down to axle height, then the fork offset pushes the axle forward.
  const t = (g.stack - g.bbDrop) / Math.sin(ha);
  const frontAxle = { x: g.reach + t * Math.cos(ha) + g.forkOffset / Math.sin(ha), y: g.bbDrop };
  const along = (len: number) => ({ x: -len * Math.cos(sa), y: len * Math.sin(sa) });
  return {
    bb: { x: 0, y: 0 },
    rearAxle,
    frontAxle,
    headTop,
    headBottom,
    seatTop: along(g.seatTube),
    topTubeRear: along(g.seatTube - 30),
    stayTop: along(g.seatTube - 70),
    saddle: along(g.seatTube + 170),
    ground: g.bbDrop - g.wheelR,
    wheelbase: Math.round((frontAxle.x - rearAxle.x) * 10) / 10,
  };
}

/** A typical triathlon / time-trial frame, size M. Illustrative numbers. */
export const TT_GEOMETRY: Geometry = {
  wheelR: 336,
  chainstay: 405,
  bbDrop: 70,
  stack: 515,
  reach: 425,
  headAngle: 73,
  seatAngle: 78,
  headTube: 105,
  forkOffset: 50,
  seatTube: 500,
};
