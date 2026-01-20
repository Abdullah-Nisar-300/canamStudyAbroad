import styles from './Services.module.css';
import profileEvalImg from '../../assets/service_profile_evaluation.jpg';
import universityImg from '../../assets/service_university_selection.jpg';
import docPrepImg from '../../assets/service_document_prep.jpg';
import scholarshipImg from '../../assets/service_scholarship.jpg';
import appGuidanceImg from '../../assets/service_application_guidance.jpg';
import visaSupportImg from '../../assets/service_visa_support.jpg';
import briefingImg from '../../assets/service_predeparture.jpg';
import loanImg from '../../assets/service_loan_assistance.jpg';

const servicesData = [
    {
        title: "Detailed Profile Evaluation",
        desc: "Tailored guidance to help you create a winning application profile.",
        img: profileEvalImg
    },
    {
        title: "University Selection",
        desc: "Expert advice on finding the best-fit institutions.",
        img: universityImg
    },
    {
        title: "Document Preparation",
        desc: "Professional assistance with SOPs, LORs, and essays.",
        img: docPrepImg
    },
    {
        title: "Scholarship Assistance",
        desc: "Access to exclusive funding opportunities.",
        img: scholarshipImg
    },
    {
        title: "Application Guidance",
        desc: "Streamlined process with real-time updates.",
        img: appGuidanceImg
    },
    {
        title: "Visa Support",
        desc: "Expert advice and preparation.",
        img: visaSupportImg
    },
    {
        title: "Pre-Departure Briefing",
        desc: "Essential tips for a smooth transition.",
        img: briefingImg
    },
    {
        title: "Student Loan Assistance",
        desc: "Easy access to financial support.",
        img: loanImg
    },
];

const Services = () => {
    return (
        <section className={styles.services}>
            <div className={`container ${styles.container}`}>
                <div className="title">
                    <h2>Our Services</h2>
                    <p>We provide extensive academic guidance for UG and PG programs, including MBA and PhD, through our unparalleled 'ground and cloud' system.</p>
                </div>

                <div className={styles.grid}>
                    {servicesData.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageContainer}>
                                <img src={item.img} alt={item.title} className={styles.image} />
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardDesc}>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
