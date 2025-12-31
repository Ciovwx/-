
import { GridSettings, GridType } from './types';

export const DEFAULT_SETTINGS: GridSettings = {
  gridType: GridType.SQUARE,
  spacing: 40,
  lineWidth: 1,
  lineColor: '#3b82f6',
  opacity: 0.2,
  backgroundColor: '#ffffff',
  showSubgrid: true,
  subgridSpacing: 10,
  subgridLineWidth: 0.5,
  subgridColor: '#e2e8f0',
  resolutionWidth: 1920,
  resolutionHeight: 1080,
  gradientBackground: false,
  gradientColor2: '#f1f5f9',
  gradientAngle: 45,
  edgeFade: true,
  edgeFadeStrength: 0.8
};

export const RESOLUTION_PRESETS = [
  { name: '1080p', width: 1920, height: 1080 },
  { name: '4K', width: 3840, height: 2160 },
  { name: 'iPhone', width: 1179, height: 2556 },
  { name: 'Square', width: 1080, height: 1080 }
];

export const GRID_TYPE_LABELS: Record<GridType, string> = {
  [GridType.SQUARE]: '方格',
  [GridType.DOTS]: '圆点',
  [GridType.ISOMETRIC]: '等距',
  [GridType.CROSSES]: '十字',
  [GridType.HEXAGON]: '六边形',
  [GridType.TRIANGLE]: '三角形',
  [GridType.WAVE]: '波浪',
  [GridType.DIAGONAL]: '斜线',
  [GridType.BRICK]: '砖块'
};
