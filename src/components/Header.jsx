import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/Header.module.css";

const Header = () => {
    return <>
        <nav className={styles.container}>
            <div className={styles.left}>
                Ankit
            </div>
            <div className={styles.right}>
                <Link to="/" className={styles.navLink}>Home</Link>
                <Link to="/about" className={styles.navLink}>About</Link>
                <Link to="/projects" className={styles.navLink}>Projects</Link>
                <Link to="/contact" className={styles.navLink}>Contact</Link>
            </div>
        </nav>
    </>;
}

export default Header;