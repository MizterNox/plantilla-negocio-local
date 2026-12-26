import { StarIcon } from './Icons'
import Reveal from './Reveal'

export default function Reviews({ site }) {
  const reviews = site.reviews || []

  return (
    <section className="py-20 md:py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal className="max-w-xl">
          {site.reviewsEyebrow && (
            <span className="inline-block uppercase tracking-[0.18em] text-xs font-semibold text-badge">
              {site.reviewsEyebrow}
            </span>
          )}
          <h2 className="mt-3 font-display font-bold text-3xl sm:text-4xl text-dark">
            {site.reviewsTitle || 'Lo que dicen nuestros clientes'}
          </h2>
          {site.reviewsSubtitle && (
            <p className="mt-3 text-muted text-base leading-relaxed">
              {site.reviewsSubtitle}
            </p>
          )}
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => {
            const stars = review.rating || 5
            return (
              <Reveal key={review.id || review.author} delay={index * 90}>
                <figure className="h-full flex flex-col justify-between rounded-2xl bg-surface border border-border p-6 sm:p-7">
                  <div>
                    <div
                      className="flex items-center gap-1 text-accent"
                      aria-label={`Calificación de ${stars} sobre 5 estrellas`}
                    >
                      {Array.from({ length: stars }).map((_, i) => (
                        <StarIcon key={i} className="w-4 h-4" />
                      ))}
                    </div>

                    <blockquote className="mt-5 text-[15px] sm:text-base text-dark leading-relaxed">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 pt-4 border-t border-border">
                    <p className="font-display font-semibold text-base text-dark">
                      {review.author}
                    </p>
                    <p className="text-xs text-muted mt-0.5">{review.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
