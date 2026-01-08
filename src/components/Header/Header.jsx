import logoWhiteTextImg from "../../assets/images/logoWhiteText.png";
import avatarImg from "../../assets/images/avatar.png";
import speakerImg from "../../assets/images/speaker.png";
import notificationBellImg from "../../assets/images/notificationBell.png";
import chevronDownImg from "../../assets/images/chevronDown.png";
import searchImg from "../../assets/images/search.png";

import styles from "./Header.module.scss";

export default function Header() {
    return (
        <header className={styles.headerContainer + ' bg-primary'}>

            <div className={styles.leftContainer}>
                <div className="d-flex align-items-center">
                    <img src={logoWhiteTextImg} alt="logo" height="16" />
                </div>

                <div className={styles.searchBarContainer}>
                    <img src={searchImg} alt="Search" width="18" height="18" />
                    <input
                        type="text"
                        placeholder="Search by student name, ack no."
                    />
                </div>
            </div>
            <div className={styles.rightContainer}>
                    <div className={styles.whatsNewContainer}>
                        <img src={speakerImg} alt="Speaker" width="22" height="22" />
                        <span>Whats New?</span>
                    </div>

                    <div className={styles.notificationContainer}>
                        <img src={notificationBellImg} alt="Bell" width="24" height="24" />
                        <span>
                            2
                        </span>
                    </div>

                    <div className={styles.profileContainer}>
                        <img
                            src={avatarImg}
                            alt="Profile"
                        />
                        <span>Dikha Goel</span>
                        <img src={chevronDownImg} alt="Arrow" width="12" height="12" />
                    </div>

            </div>
        </header>
    );
}