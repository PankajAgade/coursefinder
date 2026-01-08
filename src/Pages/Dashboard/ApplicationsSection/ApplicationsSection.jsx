import { useState } from "react";
import styles from "./ApplicationsSection.module.scss";

const tabList = [
    { title: "Pending on me", count: 15 },
    { title: "Lorem ipsum", count: 12 },
    { title: "Lorem ipsum", count: 18 },
]
export default function ApplicationsSection() {

    const [activeTab, setActiveTab] = useState(1);

    return (
        <div className={styles.applicationsSectionWrapper}>
            <div className={styles.topSection}>
                <div className={styles.headerSection}>
                    <p>Applications</p>
                </div>

                <div className={styles.tabList}>
                    {tabList.map((tab, index) => (
                        <div
                            key={index}
                            className={styles.tabItem + " " + (activeTab === index ? styles.activeTab : "")}
                            onClick={() => setActiveTab(index)}
                        >
                            {tab.title} ({tab.count})
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function CustomTable() {
    return (
        <table>
            
        </table>
    )
}