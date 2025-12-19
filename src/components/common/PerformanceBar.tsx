import React from 'react';

// --- Types ---
export type BarThickness = 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
export type TextSize = 'xs' | 'sm' | 'base' | 'md' | 'lg' | 'xl';
export type TextPosition = 'left' | 'center' | 'right';

export interface PerformanceBarProps {
  /** Required test identifier */
  dataTestId: string;
  /** Current performance value (0-100) */
  targetValue: number;
  thickness?: BarThickness;

  // --- Target Label Props (Bottom Text) ---
  targetLabelText?: string;
  targetLabelFontSize?: TextSize;
  targetLabelColor?: string;
  targetLabelPosition?: TextPosition;
  targetLabelFontFamily?: string;

  // --- Delta Label Props (Top Text) ---
  deltaLabelText?: string;
  deltaLabelFontSize?: TextSize;
  deltaLabelColor?: string;
  deltaLabelFontWeight?: string | number;

  // --- Arrow Props ---
  arrowSize?: number;
  arrowColor?: string;

  // --- Midpoint Line Props ---
  showMidpointLine?: boolean;
  midpointLineColor?: string;

  /** Width of the midpoint line in pixels. Defaults to 2. */
  midpointLineWidth?: number;

  /** * Height of the line relative to the bar thickness. 
   * 1 = Same height as bar. 2 = Twice as tall.
   * Defaults to 5.
   */
  midpointLineHeightMultiplier?: number;
}

const HEIGHT_MAP: Record<BarThickness, number> = {
  xs: 4, sm: 8, base: 12, md: 16, lg: 24, xl: 32,
};

const FONT_SIZE_MAP: Record<TextSize, number> = {
  xs: 12, sm: 14, base: 16, md: 18, lg: 20, xl: 24,
};

export const PerformanceBar: React.FC<PerformanceBarProps> = ({
  dataTestId,
  targetValue = 65,
  thickness = 'xs',

  // Target Label Defaults
  targetLabelText,
  targetLabelFontSize = 'sm',
  targetLabelColor = '#000000ff',
  targetLabelPosition = 'center',
  targetLabelFontFamily = 'sans-serif',

  // Delta Defaults
  deltaLabelText,
  deltaLabelFontSize = 'xs',
  deltaLabelColor = '#00C48C',
  deltaLabelFontWeight = 300,

  // Arrow Defaults
  arrowSize = 10,
  arrowColor = '#000',

  // Midpoint Defaults
  showMidpointLine = true,
  midpointLineColor = '#000000',

  // --- DEFAULTS: 2px width, 5x height ---
  // If user passes a prop, these are overridden.
  midpointLineWidth = 2,
  midpointLineHeightMultiplier = 5,
}) => {

  const barHeight = HEIGHT_MAP[thickness];
  const targetLabelSizePx = FONT_SIZE_MAP[targetLabelFontSize || 'sm'];
  const deltaLabelSizePx = FONT_SIZE_MAP[deltaLabelFontSize || 'xs'];

  // Top spacing calculation
  const topAreaHeight = deltaLabelSizePx + arrowSize + 8;

  // Helper for consistent line styling
  const getLineStyle = (heightMultiplier: number, width: number, color: string, leftPos: number, zIndex: number) => {
    const height = barHeight * heightMultiplier;
    const top = (barHeight - height) / 2;

    return {
      position: 'absolute' as const,
      left: `${leftPos}%`,
      top: `${top}px`,
      height: `${height}px`,
      width: `${width}px`,
      backgroundColor: color,
      transform: 'translateX(-50%)',
      zIndex: zIndex,
    };
  };

  return (
    <div data-testid={dataTestId} style={{ width: '100%', fontFamily: 'sans-serif', boxSizing: 'border-box' }}>

      {/* MAIN CHART AREA */}
      <div
        style={{
          position: 'relative',
          height: barHeight,
          marginTop: topAreaHeight,
          marginBottom: '10px',
          width: '100%'
        }}
      >

        {/* THE BAR TRACK (Gradient) */}
        <div
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '4px',
            background: 'linear-gradient(to right, #ea4335, #fbbc04, #0f9d58)',
            position: 'absolute',
            top: 0,
            left: 0,
            zIndex: 1,
          }}
        />

        {/* MIDPOINT LINE (50%) */}
        {showMidpointLine && (
          <div
            style={getLineStyle(
              midpointLineHeightMultiplier,
              midpointLineWidth,
              midpointLineColor,
              50,
              5
            )}
          />
        )}

        {/* TARGET GROUP (Only Arrow + Text) */}
        <div
          style={{
            position: 'absolute',
            left: `${targetValue}%`,
            top: 0,
            width: 0,
            height: '100%',
            zIndex: 10,
          }}
        >
          <div
            style={{
              position: 'absolute',
              bottom: '100%',
              left: 0,
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            {deltaLabelText && (
              <span
                style={{
                  color: deltaLabelColor,
                  fontSize: deltaLabelSizePx,
                  fontWeight: deltaLabelFontWeight,
                  whiteSpace: 'nowrap',
                  marginBottom: '2px',
                }}
              >
                {deltaLabelText}
              </span>
            )}

            <div
              style={{
                width: 0,
                height: 0,
                borderLeft: `${arrowSize / 2}px solid transparent`,
                borderRight: `${arrowSize / 2}px solid transparent`,
                borderTop: `${arrowSize}px solid ${arrowColor}`,
              }}
            />
          </div>
        </div>

      </div>

      {/* BOTTOM TARGET TEXT */}
      {targetLabelText && (
        <div
          style={{
            marginTop: '4px',
            textAlign: targetLabelPosition,
            color: targetLabelColor,
            fontSize: targetLabelSizePx,
            fontWeight: 300,
            fontFamily: targetLabelFontFamily,
          }}
        >
          {targetLabelText}
        </div>
      )}
    </div>
  );
};

export default PerformanceBar;