import './HeroVisual.css';

export function HeroVisual() {
    return (
        <div className="hero-visual-container">
            <div className="hero-visual-glow"></div>

            <div className="hero-frame frame-1" style={{ '--rot': '2deg' } as any}>
                <div className="frame-chrome">
                    <div className="chrome-dots">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="chrome-url"></div>
                </div>
                <div className="frame-content frame-1-content">
                    <div className="mock-hero-block"></div>
                    <div className="mock-text-line t-1"></div>
                    <div className="mock-text-line t-2"></div>
                    <div className="mock-text-line t-3"></div>
                    <div className="mock-buttons">
                        <div className="mock-btn primary"></div>
                        <div className="mock-btn secondary"></div>
                    </div>
                </div>
            </div>

            <div className="hero-frame frame-2" style={{ '--rot': '-3deg' } as any}>
                <div className="frame-chrome">
                    <div className="chrome-dots">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="chrome-url"></div>
                </div>
                <div className="frame-content frame-2-content">
                    <div className="mock-pillar pillar-1">
                        <div className="pillar-label">Design</div>
                    </div>
                    <div className="mock-pillar pillar-2">
                        <div className="pillar-label">Build</div>
                    </div>
                    <div className="mock-pillar pillar-3">
                        <div className="pillar-label">Scale</div>
                    </div>
                </div>
            </div>

            <div className="hero-frame frame-3" style={{ '--rot': '-1.5deg' } as any}>
                <div className="frame-chrome">
                    <div className="chrome-dots">
                        <span></span><span></span><span></span>
                    </div>
                    <div className="chrome-url"></div>
                </div>
                <div className="frame-content frame-3-content">
                    <div className="mock-stat">
                        <span className="stat-price">Foundation</span>
                        <span className="stat-label">Starter</span>
                    </div>
                    <div className="mock-stat">
                        <span className="stat-price">Bespoke</span>
                        <span className="stat-label">Enterprise</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
