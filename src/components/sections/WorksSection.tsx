import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { WorkCard } from "./WorkCard";

const webDesignWorks = [
  {
    title: "Projeto 01",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Projeto 02",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Projeto 03",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1522542550221-31fd8575f4e6?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Projeto 04",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Projeto 05",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Projeto 06",
    category: "Web Design",
    imageUrl: "https://images.unsplash.com/photo-1481487196290-c152efe083f5?w=500&h=625&fit=crop",
    link: "#",
  },
];

const socialMediaWorks = [
  {
    title: "Campanha 01",
    category: "Social Media",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Campanha 02",
    category: "Social Media",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Campanha 03",
    category: "Social Media",
    imageUrl: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=500&h=625&fit=crop",
    link: "#",
  },
];

const identityWorks = [
  {
    title: "Marca 01",
    category: "Identidade Visual",
    imageUrl: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Marca 02",
    category: "Identidade Visual",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&h=625&fit=crop",
    link: "#",
  },
  {
    title: "Marca 03",
    category: "Identidade Visual",
    imageUrl: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=625&fit=crop",
    link: "#",
  },
];

interface WorkSubSectionProps {
  id: string;
  title: string;
  subtitle: string;
  works: typeof webDesignWorks;
  columns?: 2 | 3;
}

function WorkSubSection({ id, title, subtitle, works, columns = 3 }: WorkSubSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div id={id} className="py-20" ref={ref}>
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

      <div
        className={`grid gap-6 ${
          columns === 3
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 sm:grid-cols-2"
        }`}
      >
        {works.map((work, index) => (
          <motion.div
            key={work.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <WorkCard {...work} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function WorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="trabalhos"
      className="min-h-screen w-full py-24 px-6 relative noise-overlay"
    >
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <span className="text-muted-foreground text-sm uppercase tracking-widest font-mono">
            Portfólio
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 tracking-tight">
            Trabalhos
          </h2>
        </motion.div>

        <WorkSubSection
          id="webdesign"
          title="Web Design"
          subtitle="Sites & Landing Pages"
          works={webDesignWorks}
          columns={3}
        />

        <WorkSubSection
          id="socialmedia"
          title="Social Media"
          subtitle="Conteúdo & Estratégia"
          works={socialMediaWorks}
          columns={3}
        />

        <WorkSubSection
          id="identidade"
          title="Identidade Visual"
          subtitle="Branding & Logos"
          works={identityWorks}
          columns={3}
        />
      </div>
    </section>
  );
}
