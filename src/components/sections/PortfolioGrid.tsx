
import { ArrowUpRight } from "lucide-react";
import AnimatedWrapper from "./AnimatedWrapper";
import { projects } from "@/data/projects";
import { Link } from "react-router-dom";

interface PortfolioGridProps {
  onContactClick?: () => void;
}

const PortfolioGrid = ({ onContactClick }: PortfolioGridProps) => (
  <section id="work" className="py-24 px-4 sm:px-6 lg:px-8 relative">
    <div className="max-w-7xl mx-auto">
      <AnimatedWrapper animation="fade-up" className="text-center mb-14 sm:mb-16">
        <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 mb-4">Portfolio</span>
        <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
          Work We're Proud Of
        </h2>
        <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto">
          Live products, MVPs, prototypes, and the proposals and mockups where every build starts.
        </p>
      </AnimatedWrapper>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto" role="list" aria-label="Portfolio projects">
        {projects.map((project, index) => {
          const isLastOdd = projects.length % 2 === 1 && index === projects.length - 1;
          return (
          <AnimatedWrapper key={project.id} animation="fade-up" delay={`${(index % 2) * 100}ms`} className={isLastOdd ? "md:col-span-2" : undefined}>
            <Link to={`/projects/${project.id}`} className="block h-full group rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2">
              <article
                role="listitem"
                aria-label={`Project: ${project.title}`}
                className={`rounded-2xl overflow-hidden h-full flex flex-col border border-slate-200 bg-white transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lg group-hover:shadow-blue-500/5 group-hover:border-blue-200 ${isLastOdd ? "md:flex-row" : ""}`}
              >
                <div className={`relative aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-200 ${isLastOdd ? "md:w-1/2 md:border-b-0 md:border-r md:aspect-auto md:min-h-[320px]" : ""}`}>
                  {project.cover ? (
                    <img
                      src={project.cover}
                      alt={`${project.title} ${project.stage ? project.stage.toLowerCase() : "project"} screenshot`}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-blue-50">
                      <project.icon className="h-14 w-14 text-blue-600/40 transition-transform duration-500 ease-out group-hover:scale-[1.06]" aria-hidden="true" />
                    </div>
                  )}
                  {project.stage && (
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-sm ring-1 ring-slate-900/5">
                      <span className={`h-1.5 w-1.5 rounded-full ${project.stage === "Live" ? "bg-emerald-500" : "bg-blue-600"}`} aria-hidden="true" />
                      {project.stage}
                    </span>
                  )}
                </div>

                <div className={`p-7 sm:p-8 flex flex-col flex-grow ${isLastOdd ? "md:w-1/2 md:justify-center" : ""}`}>
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <p className="font-semibold text-xs text-slate-400 uppercase tracking-[0.15em]">{project.category}</p>
                    <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-widest text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full whitespace-nowrap">
                      {project.tag}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 leading-tight tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-slate-500 text-base leading-relaxed flex-grow">
                    {project.description}
                  </p>

                  <div className="mt-6 flex items-center text-blue-600 font-semibold text-sm">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_2px]">Read the case study</span>
                    <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </article>
            </Link>
          </AnimatedWrapper>
          );
        })}
      </div>

      {/* Portfolio CTA */}
      <AnimatedWrapper animation="fade-up" delay="200ms" className="text-center mt-20 px-4">
        <div className="bg-slate-950 p-10 sm:p-16 rounded-3xl text-white">
          <h3 className="text-2xl sm:text-4xl font-bold mb-4 leading-[1.15] tracking-tight">
            Ready to engineer your digital advantage?
          </h3>
          <p className="text-base sm:text-lg mb-8 text-slate-400 max-w-xl mx-auto leading-relaxed">
            Connect with our strategy team and turn your technical vision into a market-ready product.
          </p>
          <button
            onClick={onContactClick}
            className="group bg-white text-slate-950 px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:bg-blue-50 flex items-center gap-2 mx-auto text-sm sm:text-base"
          >
            Book a Consultation
            <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </AnimatedWrapper>
    </div>
  </section>
);

export default PortfolioGrid;
