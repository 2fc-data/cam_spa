import { Bone, Activity, Stethoscope, Scissors, Dumbbell, Syringe } from "lucide-react";
import { useInView } from "./useInView";

const services = [
  { icon: Bone, title: "Ortopedia", desc: "Diagnóstico e tratamento de doenças e lesões do sistema musculoesquelético." },
  { icon: Activity, title: "Traumatologia", desc: "Atendimento a fraturas, luxações, entorses e traumas em geral." },
  { icon: Stethoscope, title: "Clínica Médica", desc: "Consultas clínicas gerais com avaliação completa da saúde do paciente." },
  { icon: Scissors, title: "Cirurgias Ortopédicas", desc: "Procedimentos cirúrgicos com técnicas modernas para recuperação eficaz." },
  { icon: Dumbbell, title: "Reabilitação", desc: "Acompanhamento pós-cirúrgico e orientação para recuperação funcional." },
  { icon: Syringe, title: "Infiltrações", desc: "Procedimentos minimamente invasivos para alívio de dor articular." },
];

export const Services = () => {
  const { ref, isVisible } = useInView();

  return (
    <section id="servicos" className="min-h-screen flex items-center py-20 lg:py-32">
      <div ref={ref} className="container mx-auto px-4 lg:px-8">
        <div className={`max-w-3xl mx-auto text-center mb-16 ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          <p className="text-primary font-medium text-sm tracking-widest uppercase mb-3">Serviços</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground text-balance">
            Especialidades e Atendimentos
          </h2>
          <p className="mt-6 text-muted-foreground text-lg">
            Atendimento completo em Ortopedia, Traumatologia e Clínica Médica.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group relative bg-card rounded-xl p-7 border border-border/50 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 ${isVisible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="w-11 h-11 rounded-lg bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center mb-4 transition-colors duration-300">
                <s.icon className="text-primary" size={22} />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};