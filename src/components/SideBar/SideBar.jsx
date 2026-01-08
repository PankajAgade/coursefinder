import styles from "./SideBar.module.scss";
import chevronLeftImg from "../../assets/images/chevronLeft.png";
import messageImg from "../../assets/images/message.png";

import AlliedServicesIcon from "./Icons/AlliedServicesIcon";
import ApplicationIcon from "./Icons/ApplicationIcon";
import CommissionIcon from "./Icons/CommissionIcon";
import DashboardIcon from "./Icons/DashboardIcon";
import LearningResourcesIcon from "./Icons/LearningResourcesIcon";
import QuickLinksIcon from "./Icons/QuickLinksIcon";
import SearchCoursesIcon from "./Icons/SearchCoursesIcon";
import StudentIcon from "./Icons/StudentIcon";
import WalletIcon from "./Icons/WalletIcon";
import { NavLink } from "react-router";

const navLinks = [
    { id: 1, link: "/", label: "Dashboard", icon: DashboardIcon },
    { id: 2, link: "/students", label: "Students", icon: StudentIcon },
    { id: 3, link: "/applications", label: "Applications", icon: ApplicationIcon },
    { id: 4, link: "/search-courses", label: "Search Courses", icon: SearchCoursesIcon },
    { id: 5, link: "/wallet", label: "Wallet", icon: WalletIcon },
    { id: 6, link: "/commission-payments", label: "Commission Payments", icon: CommissionIcon },
    { id: 7, link: "/allied-services", label: "Allied Services", icon: AlliedServicesIcon, hasSubmenu: true },
    { id: 8, link: "/learning-resources", label: "Learning Resources", icon: LearningResourcesIcon },
    { id: 9, link: "/quick-links", label: "Quick Links", icon: QuickLinksIcon, hasSubmenu: true },
];

export default function SideBar() {
    return (
        <aside className={styles.sidebar}>

            {/* <div className={styles.collapseSection}>
                <img src={chevronLeftImg} alt="minimize" />
            </div> */}

            <nav className={styles.navSection}>
                {navLinks.map(({ id, link, icon: Icon, label }) => (
                    <NavLink
                        key={id}
                        to={link}
                        className={({ isActive }) =>
                            `${styles.navItem} ${isActive ? styles.active : ""}`
                        }

                    >
                        <Icon />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className={styles.footerSection}>
                <div className={styles.navItem}>
                    <img src={messageImg} alt="Feedback" className={styles.icon} />
                    <span>Submit feedback</span>
                </div>
            </div>
        </aside>
    );
}