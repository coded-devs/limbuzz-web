"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/content/faqs";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro">
          <h2 id="faq-title">
            Frequently asked{" "}
            <span className="hero-title-accent">questions.</span>
          </h2>
        </div>
        <div className="faq-list">
          {faqs.map(([question, answer], index) => {
            const isOpen = openIndex === index;
            const questionId = `faq-question-${index}`;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                className={`faq-item${isOpen ? " is-open" : ""}`}
                key={question}
              >
                <h3 className="faq-item-heading">
                  <button
                    className="faq-question"
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{question}</span>
                    <Plus size={20} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className={`faq-answer-shell${isOpen ? " is-open" : ""}`}
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="faq-answer-inner">
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
