import { useState } from "react";
import { User, Target, DollarSign, Wallet } from "lucide-react";

const ContactForm = () => {
  const [nome, setNome] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [credito, setCredito] = useState("");
  const [parcela, setParcela] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = encodeURIComponent(
      `Olá Rakeel! Acabei de simular no seu site.\n\nMeus dados:\nNome: ${nome}\nObjetivo: ${objetivo}\nCrédito: ${credito}\nParcela pretendida: ${parcela}\n\nGostaria de uma consultoria!`
    );
    window.open(`https://wa.me/5541987845957?text=${msg}`, "_blank");
  };

  return (
    <section id="contato" className="py-20 bg-background">
      <div className="container mx-auto px-4 max-w-lg">
        <div className="bg-primary rounded-xl border-2 border-gold p-8 shadow-2xl">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-center text-primary-foreground mb-2">
            Simule Agora
          </h2>
          <p className="text-center text-primary-foreground/70 mb-8">
            Preencha e receba uma consultoria personalizada
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="relative">
              <User className="absolute left-3 top-3.5 text-gold" size={18} />
              <input
                required
                placeholder="Seu nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-light border border-gold/30 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition"
              />
            </div>

            <div className="relative">
              <Target className="absolute left-3 top-3.5 text-gold" size={18} />
              <select
                required
                value={objetivo}
                onChange={(e) => setObjetivo(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-light border border-gold/30 text-primary-foreground focus:outline-none focus:border-gold transition appearance-none"
              >
                <option value="" disabled>Qual seu objetivo?</option>
                <option value="Comprar Imóvel">Comprar Imóvel</option>
                <option value="Trocar Veículo">Trocar Veículo</option>
                <option value="Investir do Exterior">Investir do Exterior</option>
              </select>
            </div>

            <div className="relative">
              <DollarSign className="absolute left-3 top-3.5 text-gold" size={18} />
              <input
                required
                placeholder="Valor pretendido de crédito"
                value={credito}
                onChange={(e) => setCredito(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-light border border-gold/30 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition"
              />
            </div>

            <div className="relative">
              <Wallet className="absolute left-3 top-3.5 text-gold" size={18} />
              <input
                required
                placeholder="Quanto planeja investir por mês?"
                value={parcela}
                onChange={(e) => setParcela(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-light border border-gold/30 text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gold hover:bg-gold-light text-primary font-bold py-4 rounded-xl text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Enviar para WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
