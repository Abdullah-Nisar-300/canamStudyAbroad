import { useState } from 'react';
import styles from './FAQ.module.css';

const faqData = [
    { q: "What documents are needed for university application?", a: "Students must provide a range of documents when applying to their dream university. While the list of documents depends on the chosen course, some of the common ones asked by the university are academic transcripts, SOPs, LORs, medical certificates, etc." },
    { q: "Can you help me with scholarships?", a: "Yes, we provide extensive support in identifying and applying for scholarships." },
    { q: "How do I know which program is right for me?", a: "Our counselors will evaluate your profile and interests to suggest the best fit programs." },
    { q: "Is this service available online?", a: "Yes, we offer both in-person and virtual counselling sessions." },
];

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? -1 : index);
    };

    return (
        <section className={styles.faq}>
            <div className={`container ${styles.container}`}>
                <div className="title">
                    <h2>FAQ</h2>
                    <p>Frequently Asked Questions</p>
                </div>

                <div className={styles.faqList}>
                    {faqData.map((item, index) => (
                        <div key={index} className={styles.faqItem}>
                            <button
                                className={`${styles.question} ${openIndex === index ? styles.active : ''}`}
                                onClick={() => toggleFAQ(index)}
                            >
                                {item.q}
                            </button>
                            {openIndex === index && (
                                <div className={styles.answer}>
                                    <p>{item.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
