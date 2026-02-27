import logoSrc from '../../assets/images/logo.png';

const NAV_LINKS = [
    { label: 'ABOUT ME', href: '#about' },
    { label: 'SERVICES', href: '#services' },
    { label: 'PORTFOLIO', href: '#portfolio' },
    { label: 'CONTACT', href: '#contact' },
];

function Header() {
    return (
        <header className="flex items-center justify-between px-6 py-5 md:px-10 lg:px-16 relative z-10">
            {/* Logo */}
            <a href="/" className="flex-shrink-0">
                <img
                    src={logoSrc}
                    alt="Andrés De Quintal — Creative Engineer"
                    className="h-10 md:h-12 w-auto"
                />
            </a>

            {/* Navigation — Desktop */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-10">
                {NAV_LINKS.map(({ label, href }) => (
                    <a
                        key={label}
                        href={href}
                        className="font-sans font-bold text-sm tracking-wide text-brand-cream hover:opacity-80 transition-opacity duration-200"
                    >
                        {label}
                    </a>
                ))}
            </nav>

            {/* Hamburger — Mobile */}
            <button
                type="button"
                aria-label="Abrir menú"
                className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8 text-brand-cream"
            >
                <span className="block w-6 h-0.5 bg-brand-cream" />
                <span className="block w-6 h-0.5 bg-brand-cream" />
                <span className="block w-6 h-0.5 bg-brand-cream" />
            </button>

            {/* Hamburger — Desktop (decorative, as shown in mockup) */}
            <button
                type="button"
                aria-label="Menú"
                className="hidden md:flex flex-col justify-center items-center gap-1.5 w-8 h-8 text-brand-cream hover:opacity-80 transition-opacity duration-200"
            >
                <span className="block w-7 h-0.5 bg-brand-cream" />
                <span className="block w-7 h-0.5 bg-brand-cream" />
                <span className="block w-7 h-0.5 bg-brand-cream" />
            </button>
        </header>
    );
}

export default Header;
