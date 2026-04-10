import { MessageCircle, Instagram } from "lucide-react";

const FooterCTA = () => (
  <>
    <section className="py-16 bg-primary text-center">
      <div className="container mx-auto px-4">
        <p className="text-xl md:text-2xl font-serif text-primary-foreground mb-8 max-w-2xl mx-auto italic">
          "Se eu te mostrar uma forma de pagar menos e ainda antecipar a contemplação,{" "}
          <span className="text-gold font-bold not-italic">faz sentido pra você?</span>"
        </p>
      </div>
    </section>

    <footer className="bg-primary/95 text-primary-foreground/50 py-8 text-sm">
      <div className="container mx-auto px-4 flex flex-col items-center gap-6">
        {/* Ademicon Logo */}
        <div className="flex flex-col items-center gap-1">
          <svg viewBox="0 0 120 60" className="w-20 h-10" fill="none">
            <path d="M60 8 L72 32 H48 Z" stroke="hsl(var(--gold))" strokeWidth="2.5" fill="none" />
            <rect x="52" y="22" width="16" height="10" rx="2" stroke="hsl(var(--gold))" strokeWidth="2" fill="none" />
            <circle cx="60" cy="27" r="2" fill="hsl(var(--gold))" />
          </svg>
          <span className="text-gold font-bold text-sm tracking-widest">ADEMICON</span>
        </div>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/__rakeel?igsh=MXRwOWl5bGpudjNqYg=="
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-primary-foreground/70 hover:text-gold transition-colors duration-300"
        >
          <Instagram size={20} />
          <span className="text-sm">@__rakeel</span>
        </a>

        <p>© {new Date().getFullYear()} RB Soluções Financeiras e Investimentos Ltda. Todos os direitos reservados.</p>
      </div>
    </footer>

    {/* Floating WhatsApp */}
    <a
      href="https://wa.me/5541987845957?text=Ol%C3%A1%20Rakeel!%20Gostaria%20de%20saber%20mais%20sobre%20cons%C3%B3rcios."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110"
      aria-label="WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  </>
);

export default FooterCTA;
