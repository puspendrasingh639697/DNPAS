"use client";

import Image from "next/image";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "/image/facebook.png",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "/image/linkedin.png",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/918169731592",
    icon: "/image/whatsapp.png",
  },
];

export default function FloatingSocial() {
  return (
    <div className="fixed right-4 sm:right-6 bottom-6 z-[60] flex flex-col items-center gap-3">
      {SOCIALS.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="block w-11 h-11 transition duration-200 hover:-translate-y-0.5 active:scale-95"
        >
          <Image
            src={icon}
            alt={label}
            width={44}
            height={44}
            className="w-11 h-11 object-contain"
          />
        </a>
      ))}
    </div>
  );
}