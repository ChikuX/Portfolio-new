import React from "react";
import { FaRegCopyright } from "react-icons/fa";
import styles from "../styles/Footer.module.css";
import { FaMapLocationDot } from "react-icons/fa6";
import { MdConnectWithoutContact } from "react-icons/md";

export default function Footer() {
    return <>
        <div className={styles.container}>
            <div className={styles.top}>
                <div className={styles.left}><MdConnectWithoutContact /> Contact</div>
                <div className={styles.left}><FaMapLocationDot/> Amritsar, Punjab - 143001</div>
            </div>
            <hr className={styles.custom_line}/>
            <div className={styles.bottom}><FaRegCopyright/>  2026 CodeWithAnkit. All rights reserved.</div>
        </div>
    </>
}