import bikeMovie from '../assets/bike-movie.mp4';
import phoneIllustration from '../assets/phone.svg';
import bikersIllustration from '../assets/bikers.svg';
import landingSections from '../assets/landing-sect-1.json';
import './css/Hero.css';

const sectionsById = Object.fromEntries(
    landingSections.map((section) => [section.id, section])
);

export default function Hero() {
    const coverSection = sectionsById[1] ?? landingSections[0];
    const locationSection = sectionsById[2];
    const routesSection = sectionsById[3];
    const communitySection = sectionsById[4];
    const eventsSection = sectionsById[5];

    return (
        <div className="hero-page">
            {/* Sección 1: Portada con video en bucle sin sonido y oscurecido */}
            <section className="hero-cover">
                <video
                    className="hero-video"
                    src={bikeMovie}
                    autoPlay
                    loop
                    muted
                    playsInline
                />
                <div className="hero-overlay" aria-hidden="true" />

                {coverSection && (
                    <div className="hero-cover-content">
                        <h1 className="hero-cover-title">{coverSection.title}</h1>
                        <p className="hero-cover-subtitle">{coverSection.subtitle}</p>
                        <p className="hero-cover-description">{coverSection.description}</p>
                    </div>
                )}
            </section>

            {/* Sección 2: Dos columnas - izquierda phone.svg, derecha registro id 2 */}
            {locationSection && (
                <section className="hero-section-location">
                    <div className="hero-section-container hero-split-grid">
                        <div className="hero-media-wrapper">
                            <img
                                src={phoneIllustration}
                                alt={locationSection.title}
                                className="hero-illustration"
                            />
                        </div>
                        <div className="hero-text-block">
                            <h2 className="hero-title-dark">{locationSection.title}</h2>
                            <p className="hero-subtitle-accent">{locationSection.subtitle}</p>
                            <p className="hero-description-dark">{locationSection.description}</p>
                        </div>
                    </div>
                </section>
            )}

            {/* Sección 3: Fondo oscuro centrado - registro id 3 */}
            {routesSection && (
                <section className="hero-section-routes">
                    <div className="hero-section-container">
                        <div className="hero-centered-block">
                            <h2 className="hero-title-light">{routesSection.title}</h2>
                            <p className="hero-subtitle-light-accent">{routesSection.subtitle}</p>
                            <p className="hero-description-light">{routesSection.description}</p>
                        </div>
                    </div>
                </section>
            )}

            {/* Sección 4: Fondo blanco dos columnas - izquierda registro id 4, derecha bikers.svg */}
            {communitySection && (
                <section className="hero-section-community">
                    <div className="hero-section-container hero-split-grid">
                        <div className="hero-text-block">
                            <h2 className="hero-title-dark">{communitySection.title}</h2>
                            <p className="hero-subtitle-accent">{communitySection.subtitle}</p>
                            <p className="hero-description-dark">{communitySection.description}</p>
                        </div>
                        <div className="hero-media-wrapper">
                            <img
                                src={bikersIllustration}
                                alt={communitySection.title}
                                className="hero-illustration"
                            />
                        </div>
                    </div>
                </section>
            )}

            {/* Sección 5: Fondo naranja centrado - registro id 5 */}
            {eventsSection && (
                <section className="hero-section-events">
                    <div className="hero-section-container">
                        <div className="hero-centered-block">
                            <h2 className="hero-title-light">{eventsSection.title}</h2>
                            <p className="hero-subtitle-on-orange">{eventsSection.subtitle}</p>
                            <p className="hero-description-on-orange">{eventsSection.description}</p>
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}
