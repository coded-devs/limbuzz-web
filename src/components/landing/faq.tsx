import { faqs } from "@/content/faqs";
import { Plus, ArrowUpRight } from "lucide-react";
import Link from "next/link";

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
          <Link href="/support" className="text-link">
            LIMBUZZ support
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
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
