import styles from './Features.module.css';
import {
    Users, Building, UserCheck, FileText,
    FileCheck, GraduationCap, Mic, Wallet,
    Files, Home, Plane, Video
} from 'lucide-react';

const featuresData = [
    { icon: Users, text: "In-person and Virtual Counselling" },
    { icon: Building, text: "Institute and Course Selection" },
    { icon: UserCheck, text: "Comprehensive Profile Building Support" },
    { icon: FileText, text: "Document Preparation and Editing" },
    { icon: FileCheck, text: "End-to-End Application Support" },
    { icon: GraduationCap, text: "Access to Exclusive Scholarships" },
    { icon: Mic, text: "Tailored Interview Preparation and Mock Sessions" },
    { icon: Wallet, text: "Loan Assistance" },
    { icon: Files, text: "Visa Guidance" },
    { icon: Home, text: "Accommodation Assistance" },
    { icon: Plane, text: "Pre-departure support" },
    { icon: Video, text: "Informative Webinar" },
];

const Features = () => {
    return (
        <section className={styles.features}>
            <div className={`container ${styles.container}`}>
                <div className="title">
                    <h2>Why Choose Our Premium Counselling?</h2>
                    <p>Personalized guidance, proven results</p>
                </div>

                <div className={styles.grid}>
                    {featuresData.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <feature.icon size={32} strokeWidth={1.5} />
                            </div>
                            <p className={styles.cardText}>{feature.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
