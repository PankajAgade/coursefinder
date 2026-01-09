import styles from "./Dashboard.module.scss";
import dummyUserImg from "../../assets/images/dummyUser.png";

export default function ContactRM() {
    return (
        <div className={styles.ContactRMSection}>
            <div className={styles.title}>
                <p>Contact Regional Manager</p>
            </div>
            <div className={styles.ContactRMListContainer}>
                {ContactRMList.map((item, index) => (
                    <div key={index} className={styles.ContactRMItem}>
                        <div className={styles.imgInfoSection}>
                            <img src={item.img} alt="externalLinkImg" />
                            <div className={styles.nameInfo}>
                                <p>{item.name}</p>
                                <div>
                                    <p>{item.phone}</p>
                                    <p>|</p>
                                    <p>{item.location}</p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.footerSection}>
                            <p>{item.email}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

const ContactRMList = [
    {
        name: "Santosh Sharma",
        img: dummyUserImg,
        email: "sshatmal123@kcoverseas.com",
        phone: "+91 9876543210",
        location: "Hyderabad"
    },
    {
        name: "Kiran Sharma",
        img: dummyUserImg,
        email: "kiranl123@kcoverseas.com",
        phone: "+91 9876543210",
        location: "Nagpur"
    },
    {
        name: "Santosh Verma",
        img: dummyUserImg,
        email: "Vermal123@kcoverseas.com",
        phone: "+91 9876543210",
        location: "Pune"
    },
];