import { useState } from 'react';

const SERVICES = [
    {
        name: 'Diseño Website',
        description:
            'Diseño de interfaces versátiles y personalizadas que se moldean a cualquier concepto o identidad visual. Mi enfoque no es imponer un estilo, sino actuar como el arquitecto de tu visión, transformando ideas abstractas en layouts funcionales, modernos y adaptativos. Ya sea una estética minimalista, urbana o corporativa, garantizo un resultado que respira la esencia única de tu marca.',
        tags: ['Figma', 'Branding'],
    },
    {
        name: 'Desarrollo Website',
        description: '',
        tags: [],
    },
    {
        name: 'Edicion De Videos',
        description: '',
        tags: [],
    },
];

function ServicesSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleService = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section
            className="grain-overlay bg-brand-cream"
            style={{ padding: '10rem 8% 7rem 8%' }}
        >
            <div className="relative z-10">
                {/* Section Title */}
                <div className="mb-12 md:mb-16">
                    <h2 className="flex items-baseline gap-4 flex-wrap">
                        <span
                            className="font-heading font-normal text-brand-dark uppercase"
                            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
                        >
                            SERVICIOS
                        </span>
                        <span
                            className="font-display italic text-brand-dark"
                            style={{ fontSize: 'clamp(2.5rem, 6vw, 5.5rem)' }}
                        >
                            OFRECIDOS
                        </span>
                    </h2>
                </div>

                {/* Table Header */}
                <div className="flex justify-between items-center mb-2">
                    <span className="font-display font-bold italic text-brand-dark text-xs md:text-sm">
                        nombre del servicio
                    </span>
                    <span className="font-display font-bold italic text-brand-dark text-xs md:text-sm">
                        pulsa para mas informacion
                    </span>
                </div>

                {/* Divider */}
                <div className="h-[2px] bg-brand-dark mb-1" />
                <div className="h-[2px] bg-brand-dark" />

                {/* Service Items */}
                <div>
                    {SERVICES.map((service, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={index}>
                                {/* Single unified dark box — header + content */}
                                <div
                                    className={`transition-colors duration-300 ${isOpen ? 'bg-brand-dark' : ''
                                        }`}
                                >
                                    {/* Clickable header row */}
                                    <button
                                        onClick={() => toggleService(index)}
                                        className={`w-full flex justify-between items-center py-4 md:py-5 px-6 md:px-8 group cursor-pointer transition-all duration-300 ${isOpen ? '' : 'hover:bg-brand-dark'
                                            }`}
                                    >
                                        <span
                                            className={`font-heading font-normal uppercase text-left transition-all duration-300 ${isOpen
                                                ? 'text-brand-cream translate-x-3'
                                                : 'text-brand-dark group-hover:text-brand-cream group-hover:translate-x-3'
                                                }`}
                                            style={{
                                                fontSize: 'clamp(1rem, 2vw, 1.6rem)',
                                            }}
                                        >
                                            {service.name}
                                        </span>
                                        <span
                                            className={`text-2xl md:text-3xl font-light transition-all duration-300 ${isOpen
                                                ? 'text-brand-cream rotate-45'
                                                : 'text-brand-dark group-hover:text-brand-cream group-hover:rotate-45'
                                                }`}
                                        >
                                            +
                                        </span>
                                    </button>

                                    {/* Expandable content — slides down inside the same box */}
                                    <div
                                        className="grid transition-all duration-500 ease-in-out"
                                        style={{
                                            gridTemplateRows: isOpen ? '1fr' : '0fr',
                                        }}
                                    >
                                        <div className="overflow-hidden">
                                            <div style={{ padding: '1rem 4rem 3.5rem 2.5rem' }}>
                                                {service.description && (
                                                    <p
                                                        className="font-sans font-bold text-brand-cream leading-relaxed"
                                                        style={{ fontSize: '0.9rem', maxWidth: '680px' }}
                                                    >
                                                        {service.description}
                                                    </p>
                                                )}
                                                {service.tags.length > 0 && (
                                                    <div className="flex flex-wrap" style={{ gap: '1rem', marginTop: '2.5rem' }}>
                                                        {service.tags.map((tag, i) => (
                                                            <span
                                                                key={i}
                                                                className="bg-brand-cream text-brand-dark font-sans font-bold"
                                                                style={{ padding: '0.4rem 1.2rem', borderRadius: '20px', fontSize: '0.8rem' }}
                                                            >
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="h-[2px] bg-brand-dark" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

export default ServicesSection;
