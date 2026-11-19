import { faqs } from "@/config/school";
import { Plus } from "@/components/ui/icon";
import { SectionHeading } from "@/components/ui/section-heading";

export function Faq() {
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <SectionHeading
          label="A LITTLE CLARITY"
          title={
            <>
              Good questions.
              <br />
              <em>Helpful answers.</em>
            </>
          }
          text="Choosing a school is a big decision. Here are a few things you might be wondering."
        />
        <div className="faq-list">
          {faqs.map((faq, i) => (
            <details key={faq.question}>
              <summary>
                <span>
                  <span className="faq-number">0{i + 1}</span>
                  {faq.question}
                </span>
                <Plus size={19} />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
