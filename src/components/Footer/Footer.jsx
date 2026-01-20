import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContent}`}>
                <p className={styles.copy}>Copyright © 2023 Canam Group. All rights reserved.</p>
                <div className={styles.links}>
                    <a href="#">Disclaimer</a> |
                    <a href="#">Privacy Policy</a> |
                    <a href="#">Terms & Conditions</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
