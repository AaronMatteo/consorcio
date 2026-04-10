import { BadgePercent, ShieldCheck, TrendingUp } from "lucide-react";

const items = [
  {
    icon: BadgePercent,
    title: "Zero Juros",
    desc: "Apenas taxa administrativa diluída. Sem juros abusivos de financiamento bancário.",
  },
  {
    icon: ShieldCheck,
    title: "Lei 11.795/2008",
    desc: "Garantia de valorização do crédito e segurança jurídica para o seu investimento.",
  },
  {
    icon: TrendingUp,
    title: "Poder de Compra",
    desc: "Crédito atualizado anualmente para garantir a compra à vista, preservando seu poder aquisitivo.",
  },
];

const DifferentialsSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-primary mb-12">
        Por que escolher o <span className="text-gold">Consórcio?</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item, i) => (
          <div key={i} className="text-center p-8 rounded-xl bg-muted hover:shadow-lg transition-all duration-300">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-gold mb-6">
              <item.icon size={28} />
            </div>
            <h3 className="text-xl font-serif font-bold text-primary mb-3">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default DifferentialsSection;
