import rakeelPhoto from "@/assets/rakeel.jpeg";

const HeroSection = () => {
  return (
    <section className="relative bg-primary min-h-[90vh] flex items-center overflow-hidden">
      {/* Geometric pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(197,160,89,0.3) 35px, rgba(197,160,89,0.3) 36px)`,
        }} />
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Photo */}
          <div className="flex-shrink-0">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-gold overflow-hidden shadow-2xl">
              <img src={rakeelPhoto} alt="Rakeel Barbosa - Consultora Financeira" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Text */}
          <div className="text-center lg:text-left max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-primary-foreground leading-tight mb-6">
              Realize o Sonho da Casa Própria com{" "}
              <span className="text-gold">Inteligência Financeira.</span>
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed">
              Consultoria estratégica em consórcios imobiliários. Planos flexíveis, sem juros abusivos e com foco em alavancagem patrimonial.
            </p>
            <a
              href="#planos"
              className="inline-block bg-gold hover:bg-gold-light text-primary font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Simular Meu Crédito Agora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
