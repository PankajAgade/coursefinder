import avatarImg from "../../assets/images/avatar.png";
import styles from "./Header.module.scss";
import chevronDownImg from "../../assets/images/chevronDown.png";
import speakerImg from "../../assets/images/speaker.png";
import notificationBellImg from "../../assets/images/notificationBell.png";
import ChevronLeft from "./ChevronLeft";

export default function ProfileBox({ forSideBar = false }) {
    return (
        <>
            <div className={`${styles.profileContainer} ${forSideBar ? styles.forSideBar : ""}`} id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
                <img
                    src={avatarImg}
                    alt="Profile"
                />
                <span>Dikha Goel</span>
                {/* <img src={chevronDownImg} alt="Arrow" width="12" height="12" /> */}
                <div style={{rotate: "270deg"}}>
                    <ChevronLeft size={16} strokeColor={forSideBar ? "#226CF5" : "#FFFFFF"} />
                </div>
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1" style={{width: "15rem"}}>
                <li>
                    <div className={`${styles.whatsNewContainer} ${styles.forSideBar} dropdown-item`}>
                        <img src={speakerImg} alt="Speaker" width="22" height="22" />
                        <span>Whats New?</span>
                    </div>
                </li>
                <li>
                    <div className={`${styles.whatsNewContainer} ${styles.forSideBar} dropdown-item`}>
                        <img src={notificationBellImg} alt="Speaker" width="22" height="22" />
                        <span>Notification</span>
                    </div>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li><div className="dropdown-item" href="#">Logout</div></li>
            </ul>
        </>
    )
}