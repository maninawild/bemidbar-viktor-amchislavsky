import { site } from "@/lib/site";

type SocialLink = {
  href: string;
  label: string;
  icon: "facebook" | "instagram" | "telegram" | "vk";
};

const links: SocialLink[] = [
  { href: site.vk, label: "VK Виктора Амчиславского", icon: "vk" },
  site.telegram && { href: site.telegram, label: "Telegram Виктора Амчиславского", icon: "telegram" },
  { href: site.facebook, label: "Facebook Виктора Амчиславского", icon: "facebook" },
  { href: site.instagram, label: "Instagram Виктора Амчиславского", icon: "instagram" }
].filter((link): link is SocialLink => Boolean(link));

function SocialIcon({ icon }: { icon: SocialLink["icon"] }) {
  if (icon === "facebook") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M14.2 8.1V6.7c0-.7.5-.9.9-.9h2.2V2.2L14.2 2c-3.4 0-4.5 2.1-4.5 4.3v1.8H7v3.7h2.7V22h4.1V11.8h3.1l.5-3.7h-3.2Z" />
      </svg>
    );
  }

  if (icon === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M7.3 2h9.4A5.3 5.3 0 0 1 22 7.3v9.4a5.3 5.3 0 0 1-5.3 5.3H7.3A5.3 5.3 0 0 1 2 16.7V7.3A5.3 5.3 0 0 1 7.3 2Zm0 2A3.3 3.3 0 0 0 4 7.3v9.4A3.3 3.3 0 0 0 7.3 20h9.4a3.3 3.3 0 0 0 3.3-3.3V7.3A3.3 3.3 0 0 0 16.7 4H7.3Zm4.7 3.3A4.7 4.7 0 1 1 12 16.7a4.7 4.7 0 0 1 0-9.4Zm0 2A2.7 2.7 0 1 0 12 14.7a2.7 2.7 0 0 0 0-5.4Zm5.1-2.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />
      </svg>
    );
  }

  if (icon === "vk") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M3.3 7.2c.1 5.8 3 9.3 8.2 9.3h.3v-3.3c1.9.2 3.3 1.6 3.9 3.3h3c-.8-2.6-2.7-4.1-3.9-4.7 1.2-.8 2.9-2.6 3.3-4.6h-2.7c-.6 1.8-2.1 3.6-3.6 3.7V7.2H9.1v6.4C7.5 13.2 5.5 11.2 5.4 7.2z" />
      </svg>
    );
  }

  if (icon === "telegram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M21 4.5 3.9 11.1c-1.1.4-1.1 1.1-.2 1.4l4.4 1.4 1.7 5.2c.2.6.3.8.7.8s.6-.2.9-.5l2.1-2 4.3 3.1c.8.4 1.3.2 1.5-.8L22 5.8c.3-1-.4-1.5-1-1.3ZM8.8 13.6l9.8-6.2c.5-.3.9-.1.5.2l-8.4 7.6-.3 3.1z" />
      </svg>
    );
  }

  return null;
}

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`social-links ${className}`} aria-label="Социальные ссылки">
      {links.map((link) => (
        <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label}>
          <SocialIcon icon={link.icon} />
        </a>
      ))}
    </div>
  );
}
