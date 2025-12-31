
import React, { useRef, useEffect } from 'react';
import { GridSettings, GridType } from '../types';

interface PreviewCanvasProps {
  settings: GridSettings;
  className?: string;
  onCanvasReady?: (canvas: HTMLCanvasElement) => void;
}

const PreviewCanvas: React.FC<PreviewCanvasProps> = ({ settings, className, onCanvasReady }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const {
      gridType, spacing: rawSpacing, lineWidth, lineColor, opacity,
      backgroundColor, showSubgrid, subgridSpacing: rawSubgridSpacing, subgridColor,
      resolutionWidth, resolutionHeight, gradientBackground,
      gradientColor2, gradientAngle, edgeFade, edgeFadeStrength
    } = settings;

    const spacing = Math.max(10, rawSpacing);
    const subgridSpacing = Math.max(2, rawSubgridSpacing);

    canvas.width = resolutionWidth;
    canvas.height = resolutionHeight;

    ctx.save();
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, resolutionWidth, resolutionHeight);
    ctx.restore();

    const offscreen = document.createElement('canvas');
    offscreen.width = resolutionWidth;
    offscreen.height = resolutionHeight;
    const octx = offscreen.getContext('2d');
    if (!octx) return;

    const setLineStyle = (color: string, width: number) => {
      octx.strokeStyle = color;
      octx.lineWidth = width;
      octx.lineCap = 'round';
      octx.lineJoin = 'round';
    };

    setLineStyle(lineColor, lineWidth);
    octx.beginPath();

    switch (gridType) {
      case GridType.SQUARE:
        for (let x = 0; x <= resolutionWidth; x += spacing) {
          octx.moveTo(x, 0); octx.lineTo(x, resolutionHeight);
        }
        for (let y = 0; y <= resolutionHeight; y += spacing) {
          octx.moveTo(0, y); octx.lineTo(resolutionWidth, y);
        }
        break;

      case GridType.DOTS:
        octx.fillStyle = lineColor;
        for (let x = 0; x <= resolutionWidth; x += spacing) {
          for (let y = 0; y <= resolutionHeight; y += spacing) {
            octx.beginPath();
            octx.arc(x, y, lineWidth, 0, Math.PI * 2);
            octx.fill();
          }
        }
        break;

      case GridType.CROSSES:
        const cs = lineWidth * 3;
        for (let x = 0; x <= resolutionWidth; x += spacing) {
          for (let y = 0; y <= resolutionHeight; y += spacing) {
            octx.moveTo(x - cs, y); octx.lineTo(x + cs, y);
            octx.moveTo(x, y - cs); octx.lineTo(x, y + cs);
          }
        }
        break;

      case GridType.ISOMETRIC:
        const hIso = spacing * Math.sin(Math.PI / 3);
        for (let y = -resolutionHeight; y <= resolutionHeight * 2; y += hIso) {
          octx.moveTo(0, y); octx.lineTo(resolutionWidth, y);
        }
        const tan60 = Math.tan(Math.PI/3);
        for (let x = -resolutionWidth * 2; x <= resolutionWidth * 2; x += spacing) {
          octx.moveTo(x, 0); octx.lineTo(x + resolutionHeight / tan60, resolutionHeight);
          octx.moveTo(x, 0); octx.lineTo(x - resolutionHeight / tan60, resolutionHeight);
        }
        break;

      case GridType.HEXAGON:
        const rHex = spacing / 2;
        const hH = rHex * Math.sin(Math.PI / 3);
        for (let y = 0; y <= resolutionHeight + rHex; y += hH * 2) {
          for (let x = 0; x <= resolutionWidth + rHex; x += spacing * 1.5) {
            drawHex(octx, x, y, rHex);
            drawHex(octx, x + spacing * 0.75, y + hH, rHex);
          }
        }
        break;

      case GridType.TRIANGLE:
        const hTri = spacing * Math.sin(Math.PI / 3);
        for (let y = 0; y <= resolutionHeight + hTri; y += hTri) {
          octx.moveTo(0, y); octx.lineTo(resolutionWidth, y);
          const offset = (y / hTri) % 2 === 0 ? 0 : spacing / 2;
          for (let x = -spacing; x <= resolutionWidth + spacing; x += spacing) {
             octx.moveTo(x + offset, y);
             octx.lineTo(x + offset + spacing/2, y + hTri);
             octx.moveTo(x + offset, y);
             octx.lineTo(x + offset - spacing/2, y + hTri);
          }
        }
        break;

      case GridType.WAVE:
        const amp = spacing / 4;
        for (let y = 0; y <= resolutionHeight + spacing; y += spacing) {
          octx.moveTo(0, y);
          for (let x = 0; x <= resolutionWidth; x += 5) {
            octx.lineTo(x, y + Math.sin(x / spacing * Math.PI * 2) * amp);
          }
        }
        break;

      case GridType.DIAGONAL:
        for (let i = -resolutionHeight; i <= resolutionWidth + resolutionHeight; i += spacing) {
          octx.moveTo(i, 0);
          octx.lineTo(i + resolutionHeight, resolutionHeight);
        }
        break;

      case GridType.BRICK:
        for (let y = 0; y <= resolutionHeight + spacing; y += spacing / 2) {
          octx.moveTo(0, y);
          octx.lineTo(resolutionWidth, y);
          const offset = (Math.round(y / (spacing / 2))) % 2 === 0 ? 0 : spacing / 2;
          for (let x = offset; x <= resolutionWidth; x += spacing) {
            octx.moveTo(x, y);
            octx.lineTo(x, y + spacing / 2);
          }
        }
        break;
    }
    octx.stroke();

    if (edgeFade) {
      octx.globalCompositeOperation = 'destination-in';
      const centerX = resolutionWidth / 2;
      const centerY = resolutionHeight / 2;
      const radius = Math.sqrt(centerX**2 + centerY**2);
      const grad = octx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(Math.max(0, edgeFadeStrength), 'rgba(0,0,0,0)');
      octx.fillStyle = grad;
      octx.fillRect(0, 0, resolutionWidth, resolutionHeight);
    }

    ctx.globalAlpha = opacity;
    ctx.drawImage(offscreen, 0, 0);

    if (onCanvasReady) {
      onCanvasReady(canvas);
    }
  };

  const drawHex = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number) => {
    ctx.moveTo(x + r, y);
    for (let i = 1; i < 6; i++) {
        ctx.lineTo(x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3));
    }
    ctx.closePath();
  }

  useEffect(() => {
    const timer = setTimeout(draw, 16);
    return () => clearTimeout(timer);
  }, [settings]);

  return (
    <div className={`overflow-auto flex items-center justify-center p-4 lg:p-12 ${className}`}>
      <div className="relative bg-white p-1 rounded-xl shadow-2xl ring-1 ring-black/5 overflow-hidden">
          <canvas 
              ref={canvasRef} 
              className="max-w-full h-auto rounded shadow-inner cursor-zoom-in block"
              style={{ 
                  maxHeight: '80vh',
                  width: 'auto',
                  imageRendering: 'auto',
                  aspectRatio: `${settings.resolutionWidth}/${settings.resolutionHeight}` 
              }}
          />
      </div>
    </div>
  );
};

export default PreviewCanvas;
