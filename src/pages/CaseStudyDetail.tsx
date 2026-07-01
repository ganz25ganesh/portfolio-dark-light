import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/site/Seo";
import GlassCard from "@/components/site/GlassCard";
import { caseStudies } from "@/data/site";

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) {
    return (
      <div className="container-narrow py-24 text-center">
        <h1 className="text-3xl font-semibold">Case study not found</h1>
        <Button asChild variant="hero" className="mt-6"><Link to="/case-studies">Back to case studies</Link></Button>
      </div>
    );
  }
  return (
    <>
      <Seo title={`${c.title} — Gani`} description={c.summary} path={`/case-studies/${c.slug}`} />
      <article className="container-narrow pt-12 md:pt-20 pb-16">
        <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> All case studies
        </Link>
        <div className="mt-6 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-secondary px-3 py-1 text-muted-foreground">{c.industry}</span>
          <span className="rounded-full bg-gradient-primary px-3 py-1 text-primary-foreground font-medium">{c.metric}</span>
        </div>
        <h1 className="mt-4 text-4xl md:text-5xl font-display font-semibold tracking-tight text-balance">{c.title}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{c.summary}</p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
          {c.kpis.map((k) => (
            <GlassCard key={k.label} hover={false} className="text-center py-6">
              <div className="text-2xl font-display font-semibold text-gradient">{k.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{k.label}</div>
            </GlassCard>
          ))}
        </div>

        <Section title="The challenge">{c.challenge}</Section>
        <Section title="Strategy">{c.strategy}</Section>
        <Section title="Tracking">{c.tracking}</Section>
        <Section title="Optimization">{c.optimization}</Section>

        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-3">Platforms</h2>
          <div className="flex flex-wrap gap-2">
            {c.platforms.map((p) => (<span key={p} className="rounded-full glass px-3 py-1.5 text-sm">{p}</span>))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-semibold mb-3">Screenshots</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[1, 2].map((i) => (
              <div key={i} className="aspect-video rounded-2xl glass flex items-center justify-center text-muted-foreground">
                <ImageIcon className="h-8 w-8 opacity-40" aria-hidden />
                <span className="sr-only">Screenshot placeholder {i}</span>
              </div>
            ))}
          </div>
        </div>

        <Section title="Learnings">{c.learnings}</Section>

        <div className="mt-16 rounded-3xl glass-strong p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold">Want results like this?</h2>
          <p className="mt-2 text-muted-foreground">Let's talk about your funnel.</p>
          <Button asChild variant="hero" size="lg" className="mt-6"><Link to="/contact">Book a discovery call <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
      </article>
    </>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      <p className="text-muted-foreground leading-relaxed">{children}</p>
    </section>
  );
}
