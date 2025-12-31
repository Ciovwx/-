
export enum GridType {
  SQUARE = 'SQUARE',
  DOTS = 'DOTS',
  ISOMETRIC = 'ISOMETRIC',
  CROSSES = 'CROSSES',
  HEXAGON = 'HEXAGON',
  TRIANGLE = 'TRIANGLE',
  WAVE = 'WAVE',
  DIAGONAL = 'DIAGONAL',
  BRICK = 'BRICK'
}

export interface GridSettings {
  gridType: GridType;
  spacing: number;
  lineWidth: number;
  lineColor: string;
  opacity: number;
  backgroundColor: string;
  showSubgrid: boolean;
  subgridSpacing: number;
  subgridLineWidth: number;
  subgridColor: string;
  resolutionWidth: number;
  resolutionHeight: number;
  gradientBackground: boolean;
  gradientColor2: string;
  gradientAngle: number;
  edgeFade: boolean;
  edgeFadeStrength: number;
}
