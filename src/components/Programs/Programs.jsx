import styles from './Programs.module.css';
import { BookOpen, GraduationCap, Award, ScrollText, Briefcase } from 'lucide-react';

const programsData = [
    {
        icon: BookOpen,
        title: "Undergraduate Programs",
        desc: "Navigate the admissions process with confidence. We'll help you choose the right program and guide you through applications, scholarships, and visa processes.",
        link: "Learn More"
    },
    {
        icon: GraduationCap,
        title: "Master's Programs",
        desc: "Secure your spot in a world-class graduate program with our expert guidance. From SOP writing to interviews, we've got you covered.",
        link: "Explore Master's Options"
    },
    {
        icon: Award,
        title: "MBA Programs",
        desc: "Get personalized mentorship for top MBA programs. Our experts will help you craft a winning application and maximize your chances.",
        link: "Find Your Dream MBA"
    },
    {
        icon: ScrollText,
        title: "PhD Programs",
        desc: "Receive tailored support for your PhD application process, including research proposal drafting, supervisor selection, and funding options.",
        link: "Start Your PhD Journey"
    },
    {
        icon: Briefcase,
        title: "Management Programs",
        desc: "Our specialized advisors will help you gain admission into top management programs worldwide.",
        link: "Explore Management Programs"
    },
];

const Programs = () => {
    return (
        <section className={styles.programs}>
            <div className={`container ${styles.container}`}>
                <div className="title">
                    <h2>Our Programs</h2>
                    <p>We provide extensive academic guidance for UG and PG programs, including MBA and PhD, through our unparalleled 'ground and cloud' system.</p>
                </div>

                <div className={styles.grid}>
                    {programsData.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <item.icon size={40} strokeWidth={1} />
                            </div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.desc}</p>
                            <a href="#" className={styles.link}>{item.link}</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Programs;
