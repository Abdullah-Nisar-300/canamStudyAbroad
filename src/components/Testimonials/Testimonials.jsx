import styles from './Testimonials.module.css';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import anshulImg from '../../assets/testimonial_anshul.png';
import shreyaImg from '../../assets/testimonial_shreya.png';
import nehaImg1 from '../../assets/testimonial_neha_1.png';
import nehaImg2 from '../../assets/testimonial_neha_2.png';

const testimonialsData = [
    {
        text: "Excellent guiding instructions. They are all great mentors at the real career path out of the best in the career counselling. Best out of the best in the career counselling.",
        name: "Anshul Sharma",
        detail: "Bachelors, University of Toronto",
        img: anshulImg
    },
    {
        text: "The process was very simple and easy to go through. Before Canam I thought this gonna burn a hole in my pocket but I am very happy the way it turned out.",
        name: "Shreya Bedi",
        detail: "Bachelors, University of New York",
        img: shreyaImg
    },
    {
        text: "I am currently employed at one the biggest companies in the world. All thanks to CANAM for opening door to USA for me and I love every step I ever took.",
        name: "Neha Agarwal",
        detail: "Visual Designer, Canva, USA",
        img: nehaImg1
    },
    {
        text: "I am currently employed at one the biggest companies in the world. All thanks to CANAM for opening door to USA for me and I love every step I ever took.",
        name: "Neha Agarwal",
        detail: "Visual Designer, Canva, USA",
        img: nehaImg2
    }
];

const Testimonials = () => {
    return (
        <section className={styles.testimonials}>
            <div className={`container ${styles.container}`}>
                <div className="title">
                    <h2>Testimonials</h2>
                    <p>What our students say about our services</p>
                </div>

                <div className={styles.grid}>
                    {testimonialsData.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.quoteIcon}>
                                <Quote size={24} fill="#F47521" stroke="none" />
                            </div>
                            <p className={styles.text}>{item.text}</p>
                            <div className={styles.user}>
                                <img src={item.img} alt={item.name} className={styles.avatar} />
                                <div className={styles.userInfo}>
                                    <h4 className={styles.userName}>{item.name}</h4>
                                    <span className={styles.userDetail}>{item.detail}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.pagination}>
                    <button className={styles.pageBtn}><ChevronLeft size={20} /></button>
                    <button className={styles.pageBtn}><ChevronRight size={20} /></button>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
