import { faqs } from "@/content/faqs";
import { Plus } from "lucide-react";

export function FAQ() {
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro">
          <h2 id="faq-title">
            Good questions.
            <br />
            Clear answers.
          </h2>
          <p>About setup, SOS and what to expect.</p>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <Plus size={19} aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
