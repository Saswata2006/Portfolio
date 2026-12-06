import { InnerPage } from '@/components/shared/inner-page'
import { ParallaxImage } from '@/components/shared/parallax-image'
import { Reveal } from '@/components/shared/reveal'
import { profile } from '@/content/profile'
export default function AboutPage() {
  return (
    <InnerPage
      label="About / Saswata"
      title="Curious by design."
      intro={profile.description}
      tone="mint"
    >
      <section className="container-page grid gap-12 py-24 md:grid-cols-[.8fr_1.2fr] md:items-center">
        <ParallaxImage
          src="/images/sb.jpg"
          alt="Full-colour portrait of Saswata"
          sizes="(min-width:768px) 36vw, 90vw"
          className="bg-surface-alt aspect-[4/5] rounded-[2rem]"
        />
        <Reveal direction="right">
          <p className="eyebrow text-accent mb-6">Current interests</p>
          <h2 className="heading">Engineering meets exploration.</h2>
          <ul className="mt-10 space-y-5">
            {profile.interests.map((item) => (
              <li key={item} className="border-border border-b pb-5 text-xl">
                {item}
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-8">
            Education details and milestones will appear after confirmation.
          </p>
        </Reveal>
      </section>
    </InnerPage>
  )
}
