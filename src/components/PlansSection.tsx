import { useState } from "react";
import { Building2, Car, Globe } from "lucide-react";

type Tab = "imoveis" | "veiculos" | "exterior";

const imoveisPlans = [
  { credit: "R$ 100.000,00", parcela: "R$ 427,27" },
  { credit: "R$ 200.000,00", parcela: "R$ 854,55" },
  { credit: "R$ 500.000,00", parcela: "R$ 2.165,90" },
  { credit: "R$ 1.000.000,00", parcela: "R$ 4.331,80" },
];

const veiculosPlans = [
  { credit: "R$ 50.000,00", parcela: "R$ 348,60" },
  { credit: "R$ 70.000,00", parcela: "R$ 488,04" },
  { credit: "R$ 100.000,00", parcela: "R$ 697,20" },
  { credit: "R$ 140.000,00", parcela: "R$ 813,40" },
];

const exteriorPlans = [
  { credit: "R$ 100.000", dolar: "$ 58", euro: "€ 55" },
  { credit: "R$ 200.000", dolar: "$ 116", euro: "€ 110" },
  { credit: "R$ 500.000", dolar: "$ 290", euro: "€ 275" },
  { credit: "R$ 1.000.000", dolar: "$ 580", euro: "€ 550" },
];

const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "imoveis", label: "Imóveis", icon: Building2 },
  { key: "veiculos", label: "Veículos", icon: Car },
  { key: "exterior", label: "Investir do Exterior", icon: Globe },
];

const PlansSection = () => {
  const [active, setActive] = useState<Tab>("imoveis");

  return (
    <section id="planos" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-primary mb-4">
          Planos de <span className="text-gold">Crédito</span>
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-xl mx-auto">
          Escolha a modalidade ideal para o seu objetivo financeiro.
        </p>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActive(t.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                active === t.key
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "bg-background text-foreground border border-border hover:border-gold"
              }`}
            >
              <t.icon size={18} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        {active === "imoveis" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {imoveisPlans.map((p, i) => (
              <PlanCard key={i} credit={p.credit} detail={`Parcela: ${p.parcela}`} />
            ))}
          </div>
        )}

        {active === "veiculos" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {veiculosPlans.map((p, i) => (
              <PlanCard key={i} credit={p.credit} detail={`Parcela: ${p.parcela}`} />
            ))}
          </div>
        )}

        {active === "exterior" && (
          <>
            <p className="text-center text-primary font-semibold mb-8 text-lg">
              Para brasileiros no exterior: Invista R$ 100 mil pagando apenas <span className="text-gold">$ 58 (Dólar)</span> ou <span className="text-gold">€ 55 (Euro)</span> mensais
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {exteriorPlans.map((p, i) => (
                <div key={i} className="bg-primary rounded-xl border-2 border-gold p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                  <p className="text-gold font-semibold text-sm mb-2">Crédito</p>
                  <p className="text-2xl font-bold text-primary-foreground mb-4">{p.credit}</p>
                  <div className="space-y-2 text-primary-foreground/80">
                    <p>🇺🇸 {p.dolar}/mês</p>
                    <p>🇪🇺 {p.euro}/mês</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        <p className="text-center text-muted-foreground text-sm mt-8">
          *Parcelas estimadas baseadas na modalidade de 70% da parcela antes da contemplação.
        </p>
      </div>
    </section>
  );
};

const PlanCard = ({ credit, detail }: { credit: string; detail: string }) => (
  <div className="bg-primary rounded-xl border-2 border-gold p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <p className="text-gold font-semibold text-sm mb-2">Crédito</p>
    <p className="text-2xl font-bold text-primary-foreground mb-4">{credit}</p>
    <p className="text-primary-foreground/80">{detail}</p>
  </div>
);

export default PlansSection;
