import Image from 'next/image';
import React from 'react';

const galleryList = [
    { id: 1, image: "/ImageGrid1.png", label: "Festivalen genom tiderna" },
    { id: 2, image: "/ImageGrid2.png", label: "Nyheter" },
    { id: 3, image: "/ImageGrid3.png", label: "Festivalens områden" },
    { id: 4, image: "/ImageGrid4.png", label: "Frågor och svar" },
    { id: 5, image: "/ImageGrid5.png", label: "UNG Kulturfestival" },
    { id: 6, image: "/ImageGrid6.png", label: "Partner och sponsorer" },
];

const GalleryCard = ({ image, label, priority }: { image: string; label: string; priority?: boolean }) => (
    <div className="relative w-full h-64 overflow-hidden group">
        <Image
            src={image}
            alt={label}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            priority={priority}
        />
        <span className="absolute bottom-0 left-0 bg-black font-bold text-sm p-2 m-3">
            {label}
        </span>
    </div>
);

function EventList() {
    return (
        <section className="container mx-auto p-4 lg:p-6 space-y-10 text-white">
            <h1 className="text-center font-normal text-sm sm:text-4xl uppercase">
                Det här är KULTURFESTIVALEN
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {galleryList.map((item, index) => (
                    <GalleryCard
                        key={item.id}
                        image={item.image}
                        label={item.label}
                        priority={index === 0}
                    />
                ))}
            </div>
        </section>
    );
}

export default EventList;
