import rakeelPhoto from "@/assets/rakeel.jpeg";

const AboutSection = () => (
  <section className="py-20 bg-primary">
    <div className="container mx-auto px-4">
      <div className="flex flex-col lg:flex-row items-center gap-12 max-w-4xl mx-auto">
        <div className="flex-shrink-0">
          <div className="w-56 h-56 rounded-full border-4 border-gold overflow-hidden shadow-2xl">
            <img src={rakeelPhoto} alt="Rakeel Barbosa" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-6">
            Sobre a <span className="text-gold">Especialista</span>
          </h2>
          <p className="text-primary-foreground/85 leading-relaxed text-lg">
            Rakeel Barbosa, especialista em consórcio e investimento na
            <strong className="text-gold"> Ademicon</strong>. Minha missão é ajudar
            você a planejar seus objetivos investindo em parcelas que cabem no seu bolso.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
