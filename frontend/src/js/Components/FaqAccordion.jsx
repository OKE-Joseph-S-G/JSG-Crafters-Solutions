import { useState } from 'react';

export default function FaqAccordion({ faqs }) {
    const [openIndex, setOpenIndex] = useState(0);

    if (!faqs?.length) {
        return null;
    }

    return (
        <div className="faq reveal">
            {faqs.map((faq, index) => {
                const isOpen = openIndex === index;

                return (
                    <div className={`faqItem ${isOpen ? 'is-active' : ''}`} key={faq.id}>
                        <button
                            type="button"
                            className="faqHeader"
                            aria-expanded={isOpen}
                            aria-controls={`faq-panel-${faq.id}`}
                            onClick={() => setOpenIndex(isOpen ? -1 : index)}
                        >
                            <span>{faq.question}</span>
                            <i className="ti ti-chevron-down" aria-hidden="true" />
                        </button>
                        <div
                            id={`faq-panel-${faq.id}`}
                            className="faqBody"
                            aria-hidden={!isOpen}
                        >
                            <div className="faqContent">
                                <div className="faqContent__inner">{faq.answer}</div>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
