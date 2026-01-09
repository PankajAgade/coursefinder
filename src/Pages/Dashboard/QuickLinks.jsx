import styles from "./Dashboard.module.scss";
import externalLinkImg from "../../assets/images/external-link.png";

export default function QuickLinks() {
    return (
        <div className={styles.quickLinksSection}>
            <div className={styles.title}>
                <p>Quick Links</p>
            </div>
            <div className={styles.quickLinksListContainer}>
                {QuickLinksList.map((item, index) => (
                    <div key={index} className={styles.quickLinkItem}>
                        <p>{item.title}</p>
                        <img src={externalLinkImg} alt="externalLinkImg" />
                    </div>
                ))}
            </div>
        </div>
    )
}

const QuickLinksList = [
    {
        title: "Learning resourses 1",
        link: ""
    },
    {
        title: "Learning resourses 2",
        link: ""
    },
    {
        title: "Learning resourses 3",
        link: ""
    },
    {
        title: "Learning resourses 4",
        link: ""
    },
    {
        title: "Learning resourses 5",
        link: ""
    }
];