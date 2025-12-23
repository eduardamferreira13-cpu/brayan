import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingPlan {
  name: string;
  price: string;
  period?: string;
  features: string[];
  popular?: boolean;
}

interface PricingCategoryProps {
  title: string;
  subtitle: string;
  plans: PricingPlan[];
}

const socialMediaPlans: PricingPlan[] = [
  {
    name: "Pacote Básico",
    price: "R$ 600",
    features: ["10 artes estáticas", "Entrega em até 7 dias", "2 revisões por arte"],
  },
  {
    name: "Pacote Completo",
    price: "R$ 960",
    features: [
      "6 artes carrossel",
      "6 artes estáticas",
      "Entrega em até 10 dias",
      "3 revisões por arte",
    ],
  },
  {
    name: "Acompanhamento Mensal",
    price: "R$ 1.600",
    period: "/mês",
    popular: true,
    features: [
      "15 artes inclusas",
      "Serviço de social media",
      "Estratégia para o perfil",
      "Planejamento estratégico",
      "Aplicação para maior resultado",
      "Suporte exclusivo",
    ],
  },
];

const identityPlans: PricingPlan[] = [
  {
    name: "Logo Simples",
    price: "R$ 600",
    features: ["1 conceito de logo", "Arquivo em alta resolução", "3 revisões"],
  },
  {
    name: "Logo + Variações",
    price: "R$ 750",
    popular: true,
    features: [
      "Logo principal",
      "Variações de cor",
      "Versões monocromáticas",
      "Arquivos editáveis",
      "5 revisões",
    ],
  },
  {
    name: "Identidade Completa",
    price: "R$ 947",
    features: [
      "Logo completa",
      "Paleta de cores",
      "Tipografia",
      "Manual de marca",
      "Aplicações básicas",
      "Revisões ilimitadas",
    ],
  },
];

const webDesignPlans: PricingPlan[] = [
  {
    name: "Site Básico",
    price: "R$ 600",
    features: ["Até 4 seções", "Design responsivo", "Otimização SEO básica", "Entrega em 7 dias"],
  },
  {
    name: "Site Profissional",
    price: "R$ 947",
    popular: true,
    features: [
      "Até 7 seções",
      "Design responsivo",
      "Otimização SEO completa",
      "Animações personalizadas",
      "Entrega em 10 dias",
    ],
  },
  {
    name: "Site Premium",
    price: "R$ 1.200",
    features: [
      "Sem limite de seções",
      "Alterações ilimitadas",
      "Design exclusivo",
      "Otimização SEO avançada",
      "Animações premium",
      "Suporte por 30 dias",
    ],
  },
];

function PricingCard({ plan, index }: { plan: PricingPlan; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "relative rounded-2xl border p-6 transition-all duration-300",
        plan.popular
          ? "border-primary bg-card glow-md scale-105"
          : "border-border bg-card/50 hover:border-muted-foreground/50"
      )}
    >
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
            <Star className="w-3 h-3" fill="currentColor" />
            Mais escolhido
          </span>
        </div>
      )}

      <div className="text-center mb-6">
        <h4 className="text-lg font-semibold text-foreground">{plan.name}</h4>
        <div className="mt-4">
          <span className="text-4xl font-bold text-foreground">{plan.price}</span>
          {plan.period && (
            <span className="text-muted-foreground text-sm">{plan.period}</span>
          )}
        </div>
      </div>

      <ul className="space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
            <span className="text-sm text-muted-foreground">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function PricingCategory({ title, subtitle, plans }: PricingCategoryProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div className="py-16" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <span className="text-muted-foreground text-sm uppercase tracking-widest font-mono">
          {subtitle}
        </span>
        <h3 className="text-3xl md:text-4xl font-bold mt-2 tracking-tight">
          {title}
        </h3>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {plans.map((plan, index) => (
          <PricingCard key={plan.name} plan={plan} index={index} />
        ))}
      </div>
    </div>
  );
}

export function PricingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="valores"
      className="min-h-screen w-full py-24 px-6 relative noise-overlay"
    >
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="text-muted-foreground text-sm uppercase tracking-widest font-mono">
            Investimento
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Valores
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Escolha o pacote ideal para transformar a presença digital do seu negócio
          </p>
        </motion.div>

        <PricingCategory
          title="Social Media"
          subtitle="Gestão de redes sociais"
          plans={socialMediaPlans}
        />

        <PricingCategory
          title="Identidade Visual"
          subtitle="Branding & Design"
          plans={identityPlans}
        />

        <PricingCategory
          title="Web Design"
          subtitle="Sites & Landing Pages"
          plans={webDesignPlans}
        />
      </div>
    </section>
  );
}
