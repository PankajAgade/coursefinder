import React from 'react';
import styles from "./Dashboard.module.scss";
import FilterBar from './FilterBar';
import NumberCardSection from './NumberCardSection';
import ApplicationsSection from './ApplicationsSection/ApplicationsSection';
import NewsBulletin from './NewsBulletin/NewsBulletin';
import Events from './Events/Events';
import QuickLinks from './QuickLinks';
import ContactRM from './ContactRM';
import Banner from './Banner/Banner';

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
                <Banner />
            </div>
            <div className={styles.rightSection}>
                <div className={styles.upperSubSection}>
                    <NewsBulletin />
                    <Events />
                </div>
                <div className={styles.lowerSubSection}>
                    <QuickLinks />
                    <ContactRM />
                </div>
            </div>
        </div>
    );
}