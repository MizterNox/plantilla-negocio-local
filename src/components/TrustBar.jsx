import { DynamicIcon } from './Icons'
import Reveal from './Reveal'

export default function TrustBar({ site }) {
  const pillars = site.trustBar || []
  const story = site.story

  return (
    <section id={site.trustSectionId || 'nosotros'} className="py-20 md:py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* 3 Trust Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.id || pillar.title} delay={index * 80}>
              <div className="h-full rounded-2xl bg-surface border border-border p-6 sm:p-7 transition-transform duration-300 hover:-translate-y-0.5">
                <div className="w-11 h-11 rounded-full bg-bg border border-border flex items-center justify-center text-accent mb-5">
                  <DynamicIcon name={pillar.icon} className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-xl text-dark">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-[15px] text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Optional Editorial Story Block */}
        {story && (
          <div className="mt-16 md:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-border bg-surface aspect-[4/3]">
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  loading="lazy"
                  className="w-full h-full aspect-[4/3] object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={100} className="lg:col-span-6">
              {story.eyebrow && (
                <span className="inline-block uppercase tracking-[0.18em] text-xs font-semibold text-badge">
                  {story.eyebrow}
                </span>
              )}
              <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-dark">
                {story.title}
              </h2>
              {(story.paragraphs || []).map((paragraph, i) => (
                <p
                  key={i}
                  className={`${i === 0 ? 'mt-5' : 'mt-4'} text-muted text-base leading-relaxed`}
                >
                  {paragraph}
                </p>
              ))}

              {Array.isArray(story.tags) && story.tags.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {story.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface border border-border px-4 py-1.5 text-xs font-medium text-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Reveal>
          </div>
        )}
      </div>
    </section>
  )
}
