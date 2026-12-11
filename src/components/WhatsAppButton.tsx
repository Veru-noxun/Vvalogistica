"use client";

export function WhatsAppButton() {
  const whatsappUrl =
    "https://wa.me/59177248350?text=" +
    encodeURIComponent(
      "Hola VVA Logistics SRL, deseo solicitar información sobre sus servicios logísticos y de comercio exterior."
    );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp a VVA Logistics SRL"
      title="Chatea por WhatsApp"
      className="neon-dual-glow fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-[#FF8B00]/70 bg-gradient-to-br from-[#000000] via-[#651884] to-[#FF8B00] text-white transition-all duration-300 hover:scale-110 focus:ring-2 focus:ring-[#FF8B00] focus:outline-none"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.004 2.667A13.31 13.31 0 0 0 2.667 16c0 2.342.613 4.63 1.778 6.643L2.56 29.333l6.883-1.805A13.28 13.28 0 0 0 16.004 29.333h.006C23.347 29.333 29.333 23.347 29.333 16c0-3.555-1.385-6.897-3.9-9.41a13.237 13.237 0 0 0-9.429-3.923Zm7.812 18.932c-.327.92-1.894 1.758-2.642 1.871-.675.102-1.53.145-2.467-.153-.569-.181-1.3-.422-2.234-.824-3.93-1.697-6.498-5.657-6.695-5.918-.196-.262-1.598-2.126-1.598-4.055 0-1.93 1.01-2.878 1.368-3.27.359-.393.784-.491 1.046-.491.262 0 .523.003.752.014.241.012.565-.092.884.674.327.785 1.111 2.707 1.209 2.903.098.196.164.425.033.686-.13.262-.196.425-.392.654-.196.229-.413.512-.59.687-.196.196-.4.409-.172.801.229.392 1.016 1.676 2.181 2.714 1.498 1.335 2.761 1.749 3.153 1.945.392.196.621.164.85-.098.229-.262.98-1.143 1.242-1.535.262-.392.523-.327.882-.196.36.13 2.286 1.078 2.678 1.274.392.196.654.294.752.458.098.163.098.948-.229 1.868Z" />
      </svg>
    </a>
  );
}