import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "E se eu não for contemplado?",
    a: "Tranquilidade! Todos os meses ocorrem sorteios e você pode utilizar estratégias de lances para antecipar. No final do plano, você recebe o crédito integral garantido.",
  },
  {
    q: "Posso acelerar a entrega?",
    a: "Sim! Através de estratégias de lance embutido ou com recursos próprios, é possível antecipar significativamente a sua contemplação.",
  },
  {
    q: "Consórcio é seguro?",
    a: "Totalmente. O consórcio é regulamentado pelo Banco Central e pela Lei 11.795/2008, garantindo segurança jurídica e transparência.",
  },
];

const FaqSection = () => (
  <section className="py-20 bg-muted">
    <div className="container mx-auto px-4 max-w-2xl">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-primary mb-12">
        Perguntas <span className="text-gold">Frequentes</span>
      </h2>
      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`} className="bg-background rounded-xl px-6 border border-border">
            <AccordionTrigger className="text-primary font-semibold text-left hover:no-underline">
              {faq.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {faq.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;
