import React, { useState } from 'react';
import { Sparkles, Check, Info, Heart } from 'lucide-react';

export default function NailVisualizer({ onBookCustomStyle }) {
  const [nailShape, setNailShape] = useState('almond');
  const [polishColor, setPolishColor] = useState('#FF8DA1');
  const [finish, setFinish] = useState('glossy');
  const [accent, setAccent] = useState('none');

  const shapes = [
    { id: 'almond', label: 'Almond', desc: 'Elegant, slenderizing curves' },
    { id: 'square', label: 'Square', desc: 'Classic, sharp, strong edges' },
    { id: 'coffin', label: 'Coffin / Ballerina', desc: 'Tapered sides, flat square tip' },
    { id: 'stiletto', label: 'Stiletto', desc: 'Bold, pointed, high fashion' }
  ];

  const colors = [
    { name: 'Signature Pink', hex: '#FF8DA1' },
    { name: 'Warm Mauve', hex: '#8D5A64' },
    { name: 'Gold Chrome', hex: '#D4AF37' },
    { name: 'Pearl White', hex: '#F5ECEE' },
    { name: 'Deep Cherry', hex: '#5C0A19' },
    { name: 'Lilac Cloud', hex: '#D4C5E2' },
  ];

  const finishes = [
    { id: 'glossy', label: 'Glossy', desc: 'Mirror-like glassy shine' },
    { id: 'matte', label: 'Matte', desc: 'Sleek, velvety, non-reflective' },
    { id: 'glitter', label: 'Glitter Shimmer', desc: 'Sparkling diamond dust overlay' }
  ];

  const accents = [
    { id: 'none', label: 'No Accents' },
    { id: 'goldfoil', label: 'Gold Foil Flakes' },
    { id: 'gems', label: 'Rhinestone Studs' },
    { id: 'hearts', label: 'Tiny Pink Hearts' }
  ];

  // Helper to draw the nail paths dynamically based on shape selection for 4 fingers.
  // We represent the nails as SVG path shapes that adjust their top part.
  const getNailPath = (fingerIdx, shape) => {
    // Basic finger width/offset calculations
    // Each finger has a nail centered around a coordinate
    // Finger 1 (Index): X=80, Finger 2 (Middle): X=150, Finger 3 (Ring): X=220, Finger 4 (Pinky): X=290
    // Base nail height starts at Y=100 and goes down to Y=170
    const xBase = 80 + (fingerIdx * 70);
    const yBottom = 170;
    
    switch (shape) {
      case 'almond':
        // Smooth curve tapering to a rounded tip at Y=85
        return `M ${xBase - 16} ${yBottom} 
                C ${xBase - 16} 110, ${xBase - 12} 80, ${xBase} 80 
                C ${xBase + 12} 80, ${xBase + 16} 110, ${xBase + 16} ${yBottom} 
                Z`;
      case 'square':
        // Straight sides, straight top at Y=85
        return `M ${xBase - 16} ${yBottom} 
                L ${xBase - 16} 85 
                L ${xBase + 16} 85 
                L ${xBase + 16} ${yBottom} 
                Z`;
      case 'coffin':
        // Tapered sides, flat top at Y=82, width is narrower at top
        return `M ${xBase - 16} ${yBottom} 
                L ${xBase - 9} 82 
                L ${xBase + 9} 82 
                L ${xBase + 16} ${yBottom} 
                Z`;
      case 'stiletto':
        // Sharp point at Y=75
        return `M ${xBase - 16} ${yBottom} 
                C ${xBase - 16} 120, ${xBase - 6} 90, ${xBase} 72 
                C ${xBase + 6} 90, ${xBase + 16} 120, ${xBase + 16} ${yBottom} 
                Z`;
      default:
        return '';
    }
  };

  const handleBook = () => {
    const summary = `${nailShape.toUpperCase()} shape nails in ${colors.find(c => c.hex === polishColor)?.name || 'custom'} color (${finish} finish${accent !== 'none' ? ` with ${accent}` : ''})`;
    onBookCustomStyle(summary);
  };

  return (
    <section id="customizer" className="customizer-section section-padding">
      <div className="container">
        <div className="section-header">
          <div className="badge">Interactive Tool</div>
          <h2>Nail Design Lab</h2>
          <p>Experiment with nail shapes, polish colors, and styles in real-time. Book your unique customized style directly.</p>
        </div>

        <div className="customizer-grid">
          {/* Left Panel: Preview */}
          <div className="visualizer-preview glass-card">
            <div className="preview-container">
              <svg viewBox="0 0 380 320" className="hand-svg" xmlns="http://www.w3.org/2000/svg">
                {/* SVG Filters for Shading, Glitter and Gold */}
                <defs>
                  {/* Glossy shine gradient */}
                  <linearGradient id="shineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                    <stop offset="30%" stopColor="white" stopOpacity="0.1" />
                    <stop offset="70%" stopColor="white" stopOpacity="0" />
                  </linearGradient>

                  {/* Glitter pattern */}
                  <pattern id="glitterPattern" width="10" height="10" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="0.75" fill="white" opacity="0.8" />
                    <circle cx="7" cy="4" r="0.5" fill="white" opacity="0.6" />
                    <circle cx="4" cy="8" r="0.7" fill="#FFF0F2" opacity="0.9" />
                    <circle cx="8" cy="8" r="0.4" fill="var(--gold)" opacity="0.7" />
                  </pattern>

                  {/* Gold Foil Pattern */}
                  <pattern id="goldFoil" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 5 5 Q 12 18, 18 8 T 28 22" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round" opacity="0.8"/>
                    <path d="M 2 20 Q 8 28, 15 25 T 25 10" fill="none" stroke="#E3C465" strokeWidth="1.2" strokeLinecap="round" opacity="0.9"/>
                  </pattern>
                </defs>

                {/* Hand / Fingers outline */}
                {/* Finger 1 */}
                <path d="M 60 320 C 60 210, 62 165, 80 155 C 98 165, 100 210, 100 320" fill="#FCE5E8" stroke="#F5C2C9" strokeWidth="1.5" />
                {/* Finger 2 */}
                <path d="M 130 320 C 130 190, 132 150, 150 140 C 168 150, 170 190, 170 320" fill="#FCE5E8" stroke="#F5C2C9" strokeWidth="1.5" />
                {/* Finger 3 */}
                <path d="M 200 320 C 200 200, 202 155, 220 145 C 238 155, 240 200, 240 320" fill="#FCE5E8" stroke="#F5C2C9" strokeWidth="1.5" />
                {/* Finger 4 */}
                <path d="M 270 320 C 270 230, 272 185, 290 178 C 308 185, 310 230, 310 320" fill="#FCE5E8" stroke="#F5C2C9" strokeWidth="1.5" />

                {/* Draw Nails and Overlays dynamically for each of the 4 fingers */}
                {[0, 1, 2, 3].map((fIdx) => {
                  const pathData = getNailPath(fIdx, nailShape);
                  const xBase = 80 + (fIdx * 70);
                  
                  return (
                    <g key={fIdx}>
                      {/* Nail Base (Polish Color) */}
                      <path
                        d={pathData}
                        fill={polishColor}
                        filter="drop-shadow(0px 3px 3px rgba(44,30,32,0.15))"
                        style={{ transition: 'fill 0.3s ease, d 0.3s ease' }}
                      />

                      {/* Accent Layer */}
                      {accent === 'goldfoil' && (
                        <path
                          d={pathData}
                          fill="url(#goldFoil)"
                          style={{ mixBlendMode: 'color-dodge', pointerEvents: 'none', transition: 'd 0.3s ease' }}
                        />
                      )}

                      {accent === 'gems' && (
                        // Draw small rhinestones at the nail base (Y=155)
                        <g>
                          <circle cx={xBase} cy={162} r="3" fill="#FFFFFF" stroke="#E5D3D6" strokeWidth="0.5" filter="drop-shadow(0 1px 1px rgba(0,0,0,0.2))" />
                          <circle cx={xBase - 7} cy={164} r="2" fill="#FFFFFF" stroke="#E5D3D6" strokeWidth="0.5" />
                          <circle cx={xBase + 7} cy={164} r="2" fill="#FFFFFF" stroke="#E5D3D6" strokeWidth="0.5" />
                        </g>
                      )}

                      {accent === 'hearts' && (
                        // Draw tiny pink hearts on nails
                        <g transform={`translate(${xBase - 4}, 120) scale(0.6)`} fill="#E06D82" opacity="0.85">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </g>
                      )}

                      {/* Finish Layer (Glitter) */}
                      {finish === 'glitter' && (
                        <path
                          d={pathData}
                          fill="url(#glitterPattern)"
                          style={{ mixBlendMode: 'screen', pointerEvents: 'none', transition: 'd 0.3s ease' }}
                        />
                      )}

                      {/* Finish Layer (Glossy Shine overlay) */}
                      {finish === 'glossy' && (
                        <path
                          d={pathData}
                          fill="url(#shineGrad)"
                          style={{ pointerEvents: 'none', transition: 'd 0.3s ease' }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
            
            {/* Live Config Summary Badge */}
            <div className="preview-config-badge">
              <Sparkles size={16} />
              <span>
                {nailShape.charAt(0).toUpperCase() + nailShape.slice(1)} • {finish.toUpperCase()}
              </span>
            </div>
          </div>

          {/* Right Panel: Controls */}
          <div className="visualizer-controls glass-card">
            {/* Shapes */}
            <div className="control-group">
              <h3>1. Select Nail Shape</h3>
              <div className="shapes-grid">
                {shapes.map((s) => (
                  <button
                    key={s.id}
                    className={`shape-select-btn ${nailShape === s.id ? 'active' : ''}`}
                    onClick={() => setNailShape(s.id)}
                  >
                    <span className="shape-label">{s.label}</span>
                    <span className="shape-desc">{s.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div className="control-group">
              <h3>2. Select Polish Color</h3>
              <div className="colors-row">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    className={`color-picker-dot ${polishColor === c.hex ? 'active' : ''}`}
                    style={{ backgroundColor: c.hex }}
                    onClick={() => setPolishColor(c.hex)}
                    title={c.name}
                  >
                    {polishColor === c.hex && (
                      <Check size={14} color={c.hex === '#F5ECEE' ? 'var(--dark)' : 'white'} />
                    )}
                  </button>
                ))}
                
                {/* Custom Color Selector */}
                <div className="custom-color-input-wrapper">
                  <input
                    type="color"
                    id="customColor"
                    value={polishColor}
                    onChange={(e) => setPolishColor(e.target.value)}
                    className="custom-color-input"
                  />
                  <label htmlFor="customColor" className="custom-color-label">Custom</label>
                </div>
              </div>
            </div>

            {/* Finishes */}
            <div className="control-group">
              <h3>3. Choose Finish</h3>
              <div className="finish-grid">
                {finishes.map((f) => (
                  <button
                    key={f.id}
                    className={`finish-select-btn ${finish === f.id ? 'active' : ''}`}
                    onClick={() => setFinish(f.id)}
                  >
                    <h4>{f.label}</h4>
                    <p>{f.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Accents */}
            <div className="control-group">
              <h3>4. Add Decorative Accents</h3>
              <div className="accents-row">
                {accents.map((a) => (
                  <button
                    key={a.id}
                    className={`accent-btn ${accent === a.id ? 'active' : ''}`}
                    onClick={() => setAccent(a.id)}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="control-action">
              <div className="info-box">
                <Info size={16} className="info-icon" />
                <p>Booking this custom style pre-populates your appointment options. Let our artists craft this look for you.</p>
              </div>
              <button className="btn btn-primary btn-book-custom" onClick={handleBook}>
                Book This Custom Style
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
