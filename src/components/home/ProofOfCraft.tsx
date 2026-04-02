import { ScrollReveal } from '../shared/ScrollReveal';
import tvflixImg from '../../assets/project-1-image.webp';
import weatherioImg from '../../assets/project-2-image.webp';
import './ProofOfCraft.css';

export function ProofOfCraft() {
    return (
        <section className="proof-section" id="proof">
            <ScrollReveal>
                <div className="section-label">OUR WORK</div>
                <h2 className="section-title">
                    Every project is a proof of concept.<br />
                    <em>For what we'd build for you.</em>
                </h2>
            </ScrollReveal>

            <div className="project-grid">
                {/* Card 1 — Tvflix */}
                <ScrollReveal>
                    <div className="project-card">
                        <div className="project-image-wrapper">
                            <img
                                src={tvflixImg}
                                alt="Tvflix — Movie streaming web application"
                                className="project-image"
                                loading="lazy"
                            />
                            <div className="project-overlay">
                                <span className="project-category">UI Design · Development</span>
                            </div>
                        </div>
                        <div className="project-info">
                            <div className="project-meta">
                                <span className="project-type">Web Application</span>
                                <span className="project-year">2023</span>
                            </div>
                            <div className="project-name">Movieflix</div>
                            <div className="project-desc">
                                Netflix-style movie platform with genre filtering, real-time search,
                                hero banners, and full responsive design across desktop and mobile.
                            </div>
                            <div className="project-tags">
                                <span className="tag">Front-End</span>
                                <span className="tag">UI/UX</span>
                                <span className="tag">Responsive</span>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>

                {/* Card 2 — Weatherio */}
                <ScrollReveal className="reveal-d2">
                    <div className="project-card">
                        <div className="project-image-wrapper">
                            <img
                                src={weatherioImg}
                                alt="Weatherio — Real-time weather dashboard"
                                className="project-image"
                                loading="lazy"
                            />
                            <div className="project-overlay">
                                <span className="project-category">Dashboard · Data UI</span>
                            </div>
                        </div>
                        <div className="project-info">
                            <div className="project-meta">
                                <span className="project-type">Web Application</span>
                                <span className="project-year">2024</span>
                            </div>
                            <div className="project-name">Weatherio</div>
                            <div className="project-desc">
                                Real-time weather dashboard with live API data, air quality index,
                                5-day forecast, geolocation, and city search.
                            </div>
                            <div className="project-tags">
                                <span className="tag">API Integration</span>
                                <span className="tag">Dashboard</span>
                                <span className="tag">Data UI</span>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
