import React from "react";

const artists = [
    "WUNDERHORSE", "THE MARY WALLOPERS", "EVERYTHING EVERYTHING", "JAMIE WEBSTER",
    "THE KS", "SPRINTS", "ASH", "DANIEL BEDINGFIELD", "NATHAN DAWE",
    "FABIO & GROOVERIDER", "DODGY", "LIME GARDEN", "GRADE 2", "HOTWAX",
    "MAN/WOMAN/CHAINSAW", "OCTOBER DRIFT", "MASSAOKE", "MIA KIRKLAND",
    "SHES IN PARTIES", "FLORENCE ROAD", "DAWN PENN"
];

const SpecialGuestBadge = ({ label }: { label: string }) => (
    <div
        className="relative inline-flex items-center border border-white text-white px-6 py-2 font-bold text-sm uppercase tracking-tight"
        style={{
            clipPath: "polygon(10% 0%, 100% 0%, 100% 100%, 10% 100%, 0% 50%)"
        }}
    >
        <span className="text-center text-xs leading-tight">
            {label.split("\n").map((line, idx) => (
                <React.Fragment key={idx}>
                    {line}
                    <br />
                </React.Fragment>
            ))}
        </span>
    </div>
);

function HeroSection() {
    return (
        <section className="p-6 lg:py-12 lg:px-4 flex flex-col gap-6 justify-center items-center text-white text-center">
            <p className="uppercase text-lg md:text-2xl font-normal">
                1 FESTIVAL • 5 DAGAR • 6 OMRÅDEN
            </p>

            <button className="bg-[#D0336C] px-9 py-3 font-bold text-base">
                Se hela programmet här
            </button>

            <div className="max-w-3xl mx-auto mt-8 space-y-4">
                <h1 className="text-4xl sm:text-5xl font-medium tracking-tighter uppercase">
                    QUEENS OF THE STONE AGE
                </h1>
                <p className="text-2xl sm:text-3xl font-medium uppercase">
                    MICHAEL KIWANUKA • MADNESS
                </p>

                <div className="flex flex-wrap justify-center text-sm sm:text-lg font-medium uppercase gap-x-2 gap-y-1">
                    {artists.map((name, index) => (
                        <span key={name}>
                            {name}
                            {index < artists.length - 1 && (
                                <span className="mx-1 font-bold">•</span>
                            )}
                        </span>
                    ))}
                </div>

                <div className="mt-6 flex flex-wrap justify-center items-center gap-6 text-xs sm:text-sm uppercase">
                    <div className="space-y-2">
                        <span className="text-white font-medium">THE CHARLATANS</span>
                        <SpecialGuestBadge label={"Afternoon\nSpecial Guest"} />
                    </div>

                    <div className="space-y-2">
                        <span className="text-white font-medium">JOEL DOMMETT</span>
                        <SpecialGuestBadge label={"Comedy\nSpecial Guest"} />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection;
