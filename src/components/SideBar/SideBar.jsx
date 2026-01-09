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
import { useEffect, useMemo, useState } from "react";
import ProfileBox from "../Header/ProfileBox";

const navLinks = [
    { id: 1, link: "/", label: "Dashboard", icon: DashboardIcon, activeIconProps: { strokeColor: "#FFFFFF", fillColor: "#E4ECFD" } },
    {
        id: 2, link: "/students", label: "Students", icon: StudentIcon, activeIconProps: { defaultStroke: "#FFFFFF", defaultBlue: "#FFFFFF" }
    },
    { id: 3, link: "/applications", label: "Applications", icon: ApplicationIcon },
    { id: 4, link: "/search-courses", label: "Search Courses", icon: SearchCoursesIcon, activeIconProps: { defaultStroke: "#FFFFFF" } },
    { id: 5, link: "/wallet", label: "Wallet", icon: WalletIcon },
    { id: 6, link: "/commission-payments", label: "Commission Payments", icon: CommissionIcon, activeIconProps: { defaultBlue: "#FFFFFF" } },
    { id: 7, link: "/allied-services", label: "Allied Services", icon: AlliedServicesIcon, hasSubmenu: true, activeIconProps: { defaultBlue: "#FFFFFF" } },
    { id: 8, link: "/learning-resources", label: "Learning Resources", icon: LearningResourcesIcon, activeIconProps: { defaultBlue: "#FFFFFF", defaultStroke: "#FFFFFF" } },
    { id: 9, link: "/quick-links", label: "Quick Links", icon: QuickLinksIcon, hasSubmenu: true, activeIconProps: { defaultBlue: "#FFFFFF", } },
];

export default function SideBar({ isMenuOpenFromHeader }) {

    const [isSidebarExpand, setIsSidebarExpand] = useState(true);
    const [width, setWidth] = useState(window.innerWidth);
    // 1250

    useEffect(() => {
        const handleResize = () => setWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // console.log("width => ", width);

    const isMenuOpenFromHeaderCondition = useMemo(() => {
        return (isMenuOpenFromHeader && (width < 700))
    }, [isMenuOpenFromHeader, width])

    const isNeedSidebarIsFloat = useMemo(() => {
        if (isMenuOpenFromHeaderCondition) {
            return true;
        } else if ((width < 900) && isSidebarExpand) {
            return true;
        } else {
            return false;
        }
    }, [width])


    // console.log({ isNeedSidebarIsFloat, width, isSidebarExpand, isMenuOpenFromHeaderCondition });


    return (
        <>
            <>
                {(isNeedSidebarIsFloat && width > 700) &&
                    <div style={{
                        minWidth: "4.8rem",
                        Width: "4.8rem",
                    }}>
                    </div>}
            </>
            <aside
                className={`${styles.sidebar} ${(isNeedSidebarIsFloat) ? styles.sidebarIsFloat : ""}`}
                style={{
                    minWidth: (isSidebarExpand || isMenuOpenFromHeaderCondition) ? "16.5rem" : "4.8rem",
                    Width: (isSidebarExpand || isMenuOpenFromHeaderCondition) ? "16.5rem" : "4.8rem",
                    // display: (isSidebarExpand || isMenuOpenFromHeader) ? "flex" : (width < 700) ? "none" : "flex"
                    // display: (width < 700 && isMenuOpenFromHeader)? "flex" : "none" 
                    display: width < 700
                        ? (isMenuOpenFromHeader ? "flex" : "none")
                        : "flex"
                }}>

                {(width < 700) &&
                    <ProfileBox forSideBar={true} />
                }

                <nav className={styles.navSection}>
                    {navLinks.map(({ id, link, icon: Icon, label, activeIconProps }) => (
                        <NavLink
                            key={id}
                            to={link}
                            className={({ isActive }) =>
                                `${styles.navItem} ${isActive ? styles.active : ""}`
                            }

                        >
                            {({ isActive }) => (
                                <>
                                    <Icon
                                        {...(isActive ? activeIconProps : {})}
                                    />

                                    {(isSidebarExpand || isMenuOpenFromHeaderCondition) &&
                                        <span>{label}</span>
                                    }
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className={styles.footerSection}>
                    <div className={styles.navItem}>
                        <img src={messageImg} alt="Feedback" className={styles.icon} />
                        {(isSidebarExpand || isMenuOpenFromHeaderCondition) &&
                            <span>Submit feedback</span>
                        }
                    </div>
                </div>
            </aside>
            {(width > 700) &&
                <div className={`${styles.sidebarMinimizeButton} ${(isNeedSidebarIsFloat) ? styles.sidebarMinimizeFloatButton : ""}`}>
                    <div
                        onClick={() => { setIsSidebarExpand((pre) => !pre) }}
                    >
                        <img
                            src={chevronLeftImg}
                            alt="chevronLeftImg"
                            style={{
                                ...(!isSidebarExpand ? { rotate: "180deg" } : {})
                            }}
                        />
                    </div>
                </div>
            }
        </>
    );
}