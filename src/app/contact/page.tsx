import { InnerPage } from '@/components/shared/inner-page'
export default function ContactPage() {
  return (
    <InnerPage
      label="Contact / Conversation"
      title="Let’s make a connection."
      intro="A direct contact method is being prepared. Verified contact details will appear here when approved."
      tone="peach"
    >
      <section className="container-page py-24">
        <div className="bg-indigo rounded-[2rem] p-10 text-white md:p-16">
          <p className="eyebrow text-white/80">Good conversations start here</p>
          <p className="mt-6 max-w-2xl text-2xl leading-snug">
            Interested in engineering, data, or an idea in progress? This page
            will provide a verified way to connect soon.
          </p>
        </div>
      </section>
    </InnerPage>
  )
}
