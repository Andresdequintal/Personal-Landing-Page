import Header from './Header';
import ScrollVelocity from '../ui/ScrollVelocity';
import SplitText from '../ui/SplitText';

const SKILLS_TEXT = 'REACT  ✦  CAPCUT  ✦  TAILWIND CSS  ✦  FIGMA  ✦  UI/UX  ✦  ';

function HeroSection() {
    return (
        <section className="grain-overlay min-h-screen bg-brand-green flex flex-col">
            {/* Header / Navigation */}
            <Header />

            {/* Hero Content */}
            <div className="flex-1 flex flex-col items-center justify-center gap-10 md:gap-14 px-6 md:px-16 lg:px-24 py-6 relative z-10">
                {/* Tagline — Playfair Display Italic */}
                <p className="font-display italic text-brand-cream text-center text-[11px] md:text-xs lg:text-sm max-w-2xl leading-relaxed mt-2">
                    Soy Andrés, desarrollador Frontend y editor de video. Combino la
                    estructura mental de un estudiante de ingeniería con el dinamismo que
                    exigen las redes sociales hoy. Sin vueltas: creo lo que necesitas para
                    destacar.
                </p>

                {/* Main Title — Cy Grotesk Grand + SplitText Animation */}
                <div
                    className="max-w-7xl w-full grain-text"
                    style={{
                        fontSize: 'clamp(3rem, 9vw, 11rem)',
                    }}
                >
                    <SplitText
                        text="CREAR CON INTENCIÓN"
                        className="font-heading font-normal uppercase leading-[1.05] tracking-tight not-italic"
                        tag="h1"
                        delay={30}
                        duration={0.8}
                        ease="power3.out"
                        splitType="chars"
                        from={{ opacity: 0, y: 50 }}
                        to={{ opacity: 1, y: 0 }}
                        threshold={0.1}
                        rootMargin="-50px"
                        textAlign="center"
                    />
                </div>
            </div>

            {/* Skills Marquee — ScrollVelocity */}
            <div className="relative z-10 pb-6">
                <ScrollVelocity
                    texts={[SKILLS_TEXT]}
                    velocity={80}
                    className="font-sans font-bold text-brand-cream text-sm md:text-base tracking-[0.25em] uppercase"
                    numCopies={4}
                />
            </div>
        </section >
    );
}

export default HeroSection;

