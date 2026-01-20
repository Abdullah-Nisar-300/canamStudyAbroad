import styles from './Header.module.css';
import { Phone } from 'lucide-react';
import logo from '../../assets/logo.png';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContent}`}>
                <div className={styles.logo}>
                    <img src={logo} alt="Canam Study Abroad" className={styles.logoImg} />
                </div>
                <div className={styles.contact}>
                    <Phone className={styles.icon} size={20} />
                    <span className={styles.contactText}>Request Call Back: </span>
                    <span className={styles.phoneNumber}>1800 137 8055</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
