import React from 'react';
import styles from "./Dashboard.module.scss";
import FilterBar from './FilterBar';
import NumberCardSection from './NumberCardSection';
import ApplicationsSection from './ApplicationsSection/ApplicationsSection';

export default function Dashboard() {
    return (
        <div className={styles.pageWrapper}>

            <div className={styles.topSection}>
                <div>
                    <p>Hey, Good Morning <span>Diksha!</span></p>
                </div>
                <div>
                    <button>Refresh Dashboard</button>
                    <button>Register Student</button>
                </div>
            </div>


            <div className={styles.leftSection}>
                <FilterBar />
                <NumberCardSection />
                <ApplicationsSection />
            </div>
            <div className={styles.rightSection}>

            </div>
        </div>
    );
}