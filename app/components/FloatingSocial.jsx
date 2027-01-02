"use client";

import Image from "next/image";

const SOCIALS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/search/top/?q=dnpas%20techno",
    icon: "/image/facebook.png",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dnpastechno/",
    icon: "/image/linkedin.png",
  },
  {
    label: "WhatsApp",
    href: "https://api.whatsapp.com/send?phone=%2B919584218956&token=eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjEyNSJ9.eyJleHAiOjE3OTg5NjM4MTQsInBob25lIjoiKzkxOTU4NDIxODk1NiIsImNvbnRleHQiOiJBZmd0WFowQ1pDOTliZ09TVkpuSE9ma3JUNndoRlFxdmQ3ZGRSdWlpNUZZQ3BvRzNPNUtDbk5PZFprSndMaUluNWRpcEJHZzlVVzdXajF5R1kwN0pfOWltUENjWjdkV0QxNEltWlNaTXVueHpaRUhIdGdwa3k0blFmVkVIazRsM1c1dEMtWkpHUkNZVGZEWUJwMFgyUmw2M0ZBIiwic291cmNlIjoiRkJfUGFnZSIsImFwcCI6ImZhY2Vib29rIiwiZW50cnlfcG9pbnQiOiJwYWdlX2N0YSJ9.24c2EleMphKQskHBpjBrL8OYckLqK1adxWKrw-BZmG6GWlbzjC8YHuYEBwfuRnhFAI_sFUBtUFV1D3up90nvMA&fbclid=IwY2xjawWlkD5leHRuA2FlbQIxMABwZG9mAWJyaWQRMW9BYjA3RlBLd1pYMGo0TUJzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEfhNlROQn8mqm-fG3wxtosUBgYjUdMODud6tLsW5qbxzLRX3SfuBHNERoWQE4_aem_FIwzP_apLOImOoBsbxhU-w",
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