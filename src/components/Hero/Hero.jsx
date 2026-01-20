import styles from './Hero.module.css';
import { ArrowRight } from 'lucide-react';
import heroImg from '../../assets/hero_illustration.png';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.content}>
                    <p className={styles.subtitle}>Start Your Journey with</p>
                    <h1 className={styles.title}>
                        Premium <span className={styles.highlight}>Study Abroad Counselling</span> for Your Dream University
                    </h1>
                    <p className={styles.description}>
                        From university selection to visa assistance, get expert guidance throughout the application journey and beyond. Personalized services for undergrad, master's, PhD, and MBA aspirants.
                    </p>
                    <a href="#" className={styles.cta}>
                        Book Free Consultation <ArrowRight size={16} />
                    </a>
                </div>
                <div className={styles.imageWrapper}>
                    <div className={styles.placeholderImage}>
                        {/* Placeholder for the illustration */}
                        <div className={styles.circleGraphic}></div>
                        <img src={heroImg} alt="Study Abroad Illustration" className={styles.heroImg} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
