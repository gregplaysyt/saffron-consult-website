import { useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import Icon from './Icon.jsx'

const FAQS = [
  {
    q: 'Do I need a visa for these retreats?',
    a: 'It depends on your passport and where you are travelling. For most destinations we work with, UK and EU passports can enter visa-free or get a visa on arrival. We send a clear checklist for your exact trip and help with any paperwork.',
  },
  {
    q: 'What should I pack for a wellness retreat?',
    a: 'Comfortable layers, swimwear for thermal and spa days, a reusable water bottle and easy walking shoes. Most retreats provide yoga mats and towels, and we send a packing list for your specific destination before you travel.',
  },
  {
    q: 'Do I need to be fit or flexible?',
    a: 'Not at all. Every retreat is built around rest, not performance. Classes are optional and taught at a gentle pace, and we can plan around any mobility needs you tell us about.',
  },
  {
    q: 'Is travel insurance required?',
    a: 'Yes. We ask every traveller to carry insurance that covers medical care and cancellations. We can recommend providers, and it gives you peace of mind if your plans change.',
  },
  {
    q: 'Will I have to give up my phone?',
    a: 'Only if you want to. Some stays offer phone-free days, but the choice is always yours. Our digital detox retreats gently encourage you to unplug, never force it.',
  },
  {
    q: 'Can you handle my dietary needs?',
    a: 'Yes. Vegetarian, vegan, gluten-free and most allergies are catered for as standard. Tell us your requirements when you book and we confirm them with the retreat before you travel.',
  },
  {
    q: 'How far ahead should I book?',
    a: 'We suggest three to six months for popular retreats and peak seasons, but last-minute places do come up. The earlier you book, the more choice you have.',
  },
  {
    q: 'What is included in the price?',
    a: 'Your stay, meals and the included classes and treatments. Flights and transfers are usually separate, and we show you a clear breakdown before you pay anything.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState(0)

  return (
    <section className="section section--white" id="faq">
      <div className="container">
        <SectionHeading
          eyebrow="Good to know"
          title="Travel requirements and answers."
          intro="The practical bits, answered so you can book with a clear head."
        />
        <div className="faq__inner">
          {FAQS.map((item, i) => (
            <div className={`faq__item ${open === i ? 'is-open' : ''}`} key={i}>
              <button
                type="button"
                className="faq__q"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span>{item.q}</span>
                <Icon name="plus" size={20} className="faq__icon" />
              </button>
              <div className="faq__a-wrap">
                <div className="faq__a">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
