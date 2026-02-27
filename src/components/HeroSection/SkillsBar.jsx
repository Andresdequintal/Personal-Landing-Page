const SKILLS = ['REACT', 'CAPCUT', 'TAILWIND CSS', 'FIGMA', 'UI/UX'];

function SkillsBar() {
    return (
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-brand-cream font-sans font-bold text-xs md:text-sm tracking-[0.25em] uppercase relative z-10">
            {SKILLS.map((skill, index) => (
                <span key={skill} className="flex items-center gap-4">
                    {index > 0 && (
                        <span className="text-brand-cream text-base" aria-hidden="true">
                            ✦
                        </span>
                    )}
                    <span>{skill}</span>
                </span>
            ))}
        </div>
    );
}

export default SkillsBar;
