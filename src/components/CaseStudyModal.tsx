import { ArrowUpRight, Github } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import ProjectVisual from './ProjectVisual';
import type { Project } from '../data/projects';

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h4 className="font-display text-sm font-bold tracking-[0.2em] text-electric-blue uppercase">
        {title}
      </h4>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-neutral-400">
          <span className="mt-1.5 w-1.5 h-1.5 shrink-0 bg-electric-blue rounded-full" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CaseStudyModal({
  project,
  open,
  onOpenChange,
}: {
  project: Project
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const cs = project.caseStudy;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto bg-white text-black sm:max-w-3xl">
        <DialogHeader className="text-left">
          <div className="flex flex-wrap items-center gap-3">
            <DialogTitle className="font-display text-3xl font-black text-black">
              {project.name}
            </DialogTitle>
          </div>
          <DialogDescription className="text-sm font-semibold tracking-wide text-electric-blue">
            {project.category}
          </DialogDescription>
        </DialogHeader>

        {/* Visual */}
        <div className="h-52 sm:h-64 rounded-2xl overflow-hidden border border-neutral-200">
          <ProjectVisual
            name={project.name}
            category={project.category}
            image={project.image}
          />
        </div>

        <div className="space-y-8 text-black">
          {cs?.overview && (
            <Block title="Overview">
              <p className="text-sm leading-relaxed text-neutral-600">{cs.overview}</p>
            </Block>
          )}

          {cs?.problem && (
            <Block title="The Problem">
              <p className="text-sm leading-relaxed text-neutral-600">{cs.problem}</p>
            </Block>
          )}

          {cs?.productContext && (
            <Block title="Product Context">
              <p className="text-sm leading-relaxed text-neutral-600">{cs.productContext}</p>
            </Block>
          )}

          {cs?.role && cs.role.length > 0 && (
            <Block title="My Role">
              <div className="flex flex-wrap gap-2">
                {cs.role.map((r) => (
                  <span
                    key={r}
                    className="px-3 py-1 bg-black/5 rounded-full text-sm text-neutral-700"
                  >
                    {r}
                  </span>
                ))}
              </div>
            </Block>
          )}

          {cs?.coreFeatures && cs.coreFeatures.length > 0 && (
            <Block title="Core Features">
              <List items={cs.coreFeatures} />
            </Block>
          )}

          {cs?.technicalArchitecture && cs.technicalArchitecture.length > 0 && (
            <Block title="Technical Architecture">
              <List items={cs.technicalArchitecture} />
            </Block>
          )}

          {cs?.challenges && cs.challenges.length > 0 && (
            <Block title="Key Challenges">
              <List items={cs.challenges} />
            </Block>
          )}

          {cs?.engineeringDecisions && cs.engineeringDecisions.length > 0 && (
            <Block title="Engineering Decisions">
              <List items={cs.engineeringDecisions} />
            </Block>
          )}

          {cs?.result && (
            <Block title="Result / Impact">
              <p className="text-sm leading-relaxed text-neutral-600">{cs.result}</p>
            </Block>
          )}

          {/* Links */}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-neutral-200">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-semibold rounded-full hover:bg-electric-blue transition-colors duration-300"
              >
                Live Product
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-black/20 text-black text-sm font-semibold rounded-full hover:border-black transition-colors duration-300"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}