import Image from "next/image"

function Banner() {
    return (
        <section className="relative w-full h-[80vh]">
            <Image
                src="/BannerImg.png"
                alt="Banner"
                fill
                className="object-cover"
                priority
            />
        </section>
    )
}

export default Banner