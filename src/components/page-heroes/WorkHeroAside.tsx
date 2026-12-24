import Link from "next/link";
import { ArrowUpRight, Globe, Megaphone, ShoppingBag, Smartphone } from "lucide-react";
import { websiteProjects } from "@/data/projects";
import { shopifyProjects } from "@/data/shopify";
import { adsClients } from "@/data/clients";
import { appProjects } from "@/data/apps";
import { ProjectScreenshot } from "@/components/projects/ProjectScreenshot";

/** Real screenshots of a featured live project, plus counts derived from the project data. */
export function WorkHeroAside() {
  // Feature client work first, then one of my own projects; team products appear in the list below.
  const project = [...shopifyProjects, ...websiteProjects].find((item) => item.featured && !item.team) ?? websiteProjects[0];
  if (!project) return null;

  const desktop = project.screenshots.find((shot) => shot.device === "desktop");
  const mobile = project.screenshots.find((shot) => shot.device === "mobile");

  return (
    <div className="grid gap-4">
      <Link
        href={`/work/${project.slug}`}
        className="group relative block rounded-[var(--radius-panel)] border border-ink/10 p-5 pb-8 transition-shadow duration-200 hover:shadow-[0_18px_40px_-24px_rgba(23,23,23,0.45)] sm:p-7 sm:pb-10"
        style={{ background: project.accent }}
      >
        {desktop ? (
          <ProjectScreenshot
            screenshot={desktop}
            priority
            sizes="(min-width: 1024px) 440px, 90vw"
            className="sm:mr-20"
          />
        ) : null}
        {mobile ? (
          <ProjectScreenshot
            screenshot={mobile}
            priority
            sizes="130px"
            className="absolute bottom-5 right-5 hidden w-[26%] max-w-[130px] sm:block"
          />
        ) : null}
        <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">
          Featured: {project.title}
          <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </span>
      </Link>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-[var(--radius-card)] border border-ink/10 bg-lime p-5">
          <Globe aria-hidden="true" className="h-5 w-5" />
          <dt className="mt-4 text-sm font-medium text-ink/70">Websites</dt>
          <dd className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">{websiteProjects.length}</dd>
        </div>
        <div className="rounded-[var(--radius-card)] border border-ink/10 bg-sky p-5">
          <ShoppingBag aria-hidden="true" className="h-5 w-5" />
          <dt className="mt-4 text-sm font-medium text-ink/70">Shopify</dt>
          <dd className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">{shopifyProjects.length}</dd>
        </div>
        <div className="rounded-[var(--radius-card)] border border-ink/10 bg-peach p-5">
          <Smartphone aria-hidden="true" className="h-5 w-5" />
          <dt className="mt-4 text-sm font-medium text-ink/70">Apps</dt>
          <dd className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">{appProjects.length}</dd>
        </div>
        <div className="rounded-[var(--radius-card)] border border-ink/10 bg-lavender p-5">
          <Megaphone aria-hidden="true" className="h-5 w-5" />
          <dt className="mt-4 text-sm font-medium text-ink/70">Ad accounts</dt>
          <dd className="font-display text-4xl font-bold tracking-[-0.03em] text-ink">{adsClients.length}</dd>
        </div>
      </dl>
    </div>
  );
}
