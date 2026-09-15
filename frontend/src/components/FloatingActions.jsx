import whatsappIcon from "../assets/icons/whatsapp.png";
import instagramIcon from "../assets/icons/instagram.png";
import callIcon from "../assets/icons/call.png";

const WHATSAPP_URL =
  "https://wa.me/919876543210?text=" +
  encodeURIComponent("Hi Gymshala! I have a question about membership.");

const actions = [
  {
    label: "Instagram",
    // Replace with the gym's handle, e.g. https://www.instagram.com/gymshala.ludhiana
    href: "https://www.instagram.com/",
    external: true,
    bg: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white",
    icon: instagramIcon,
  },
  {
    label: "WhatsApp",
    href: WHATSAPP_URL,
    external: true,
    bg: "bg-[#25D366] text-black",
    icon: whatsappIcon,
  },
  {
    label: "Call now",
    href: "tel:+919876543210",
    external: false,
    bg: "bg-[#feff00] text-black",
    icon: callIcon,
  },
];

export default function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-20 flex flex-col gap-3 sm:bottom-6 sm:right-6">
      {actions.map((a, i) => (
        <a
          key={a.label}
          href={a.href}
          {...(a.external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          aria-label={a.label}
          title={a.label}
          style={{ animationDelay: `${300 + i * 120}ms` }}
          className={`float-in flex h-auto w-full items-center justify-center rounded-full shadow-lg transition hover:scale-110 active:scale-95 ${a.bg}`}
        >
          <img src={a.icon} alt="" className="h-12 w-12  object-contain" />
        </a>
      ))}
    </div>
  );
}
