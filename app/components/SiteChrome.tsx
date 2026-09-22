import Image from "next/image";
import Link from "next/link";
import { SITE } from "../site";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { href: "/#save-the-date", label: "Save the date" },
  { href: "/#evento", label: "A Liga" },
  { href: "/#rei", label: "Rei da Norte" },
  { href: "/#rainha", label: "Rainha da Norte" },
  { href: "/noticias", label: "Notícias" },
  { href: "/#contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
      <Link href="/" aria-label="X1 da Norte — página inicial">
        <Image
          src="/logo.png"
          alt="Logo X1 da Norte"
          width={200}
          height={160}
          priority
          className="h-20 w-auto object-contain md:h-24"
        />
      </Link>
      <div className="flex items-center gap-8">
        <nav className="hidden gap-8 text-xs font-bold uppercase tracking-[0.28em] text-muted lg:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-gold">
              {link.label}
            </Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg-deep">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_.8fr_auto] lg:items-start">
          <div>
            <Image src="/logo.png" alt="Logo X1 da Norte" width={140} height={112} className="h-20 w-auto object-contain" />
            <p className="mt-5 max-w-md text-sm leading-6 text-faint">
              X1 da Norte é duelo, cinturão e chamada pesada. Quem quer respeito precisa provar dentro da quadra.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Mapa</p>
            <div className="mt-5 grid gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-bold uppercase tracking-[0.16em] text-muted transition hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Contato</p>
            <div className="mt-5 flex items-center gap-3">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-icon-button">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" /></svg>
              </a>
              <a href={SITE.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="footer-icon-button">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10.5 9.5 5 2.5-5 2.5z" /></svg>
              </a>
              <a href={`mailto:${SITE.email}`} aria-label="Email" className="footer-icon-button">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
              </a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="footer-icon-button footer-icon-button-gold">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19.5 6.2 16A8 8 0 1 1 9 18.2Z" /><path d="M9.2 8.8c.2-.5.4-.6.7-.6h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2.1.4-.1.6l-.4.5c.7 1.2 1.6 2.1 2.9 2.8l.5-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.6v.5c0 .3-.1.5-.5.7-.5.2-1.1.4-1.8.3-3.4-.4-6.2-3.1-6.7-6.5-.1-.7.1-1.4.3-1.9Z" /></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs font-semibold uppercase tracking-[0.18em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 X1 da Norte. Todos os direitos reservados.</p>
          <p>
            Desenvolvido por{" "}
            <a href="https://devleaoagencia.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-gold transition hover:text-ink-strong">
              DevLeão
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
