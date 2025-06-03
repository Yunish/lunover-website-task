import { FacebookIcon } from "@/icons/FacebookIcon"
import { InstagramIcon } from "@/icons/InstagramIcon"
import { TikTokIcon } from "@/icons/TiktokIcon"
import Image from "next/image"
import Link from "next/link"

function Footer() {
    return (
        <footer className="bg-black p-4 lg:p-6">
            <div className="container mx-auto border-t border-white/20 pt-4 pb-6">
                <div className="flex justify-between items-center text-white gap-4 flex-wrap">
                    {/* Logo */}
                    <div className="relative w-18 lg:w-24 h-9">
                        <Image
                            src="/FooterLogo.png"
                            alt="Footer Logo"
                            fill
                            className="object-contain"
                            priority={false}
                        />
                    </div>

                    {/* Social Links */}
                    <div className="space-y-1 hidden lg:block">
                        <p className="text-xs lg:text-sm font-bold">Följ oss</p>
                        <div className="flex gap-3 items-center">
                            <Link
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <InstagramIcon />
                            </Link>
                            <Link
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <FacebookIcon />
                            </Link>
                            <Link
                                href="https://tiktok.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                            >
                                <TikTokIcon />
                            </Link>
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="text-xs lg:text-sm space-y-1">
                        <p className="font-bold">KONTAKT</p>
                        <span className="font-medium">kulturfestivalen@stockholm.se</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
