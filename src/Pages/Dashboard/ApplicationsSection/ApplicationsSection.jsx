import { useMemo, useState } from "react";
import styles from "./ApplicationsSection.module.scss";
import ChevronLeft from "./ChevronLeft";

const tabList = [
    { title: "Pending on me", count: 15 },
    { title: "Lorem ipsum", count: 12 },
    { title: "Lorem ipsum", count: 18 },
]
export default function ApplicationsSection() {

    const [activeTab, setActiveTab] = useState(0);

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

            <div className={styles.tableSection}>
                <CustomTable />
            </div>
        </div>
    );
}

function CustomTable() {

    const [page, setPage] = useState(1);
    const perPAgeLimit = 5;

    const bulkReactTableData = useMemo(() => Array(15).fill(studentObj).map((item, index) => ({ ...item, no: item.no + index })), []);

    const getPageData = useMemo(() => {
        const startIndex = (page - 1) * perPAgeLimit;
        return bulkReactTableData.slice(startIndex, startIndex + perPAgeLimit);
    }, [page, bulkReactTableData]);
    const totalPages = useMemo(() => Math.ceil(bulkReactTableData.length / perPAgeLimit), [bulkReactTableData]);

    return (
        <>
            <div style={{overflowX: "auto", width: "100%"}}>
                <table className={styles.customTable}>
                    <thead>
                        <tr>
                            <th>Ack. no.</th>
                            <th>Student name</th>
                            <th>University</th>
                            <th>Program</th>
                            <th>Pending Since</th>
                        </tr>
                    </thead>
                    <tbody>
                        {getPageData.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                <td><div>{row.no}</div></td>
                                <td>
                                    <div>
                                        <p>{row.studentName}</p>
                                        <p>{row.email}</p>
                                    </div>
                                </td>
                                <td><div className={styles.universityCell}>{row.university}</div></td>
                                <td><div className={styles.programCell}>{row.program}</div></td>
                                <td>
                                    <div>
                                        <p>{row.day} Day</p>
                                        <p>{row.pendingSince}</p>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className={styles.paginationSection}>
                <div onClick={() => {
                    if (page > 1) setPage(page - 1);
                }}>
                    <ChevronLeft size={16} strokeColor={page === 1 ? "#939393" : "#226CF5"} />
                </div>
                {Array.from({ length: totalPages }).map((_, index) => (
                    <div
                        key={index}
                        className={styles.pageNumber + " " + (page === index + 1 ? styles.activePage : "")}
                        onClick={() => setPage(index + 1)}
                    >{index + 1}</div>
                ))}
                <div className={styles.rotate180} onClick={() => {
                    if (page < totalPages) setPage(page + 1);
                }}>
                    <ChevronLeft size={16} strokeColor={page === totalPages ? "#939393" : "#226CF5"} />
                </div>
            </div>
        </>
    )
}

const studentObj = {
    no: 117110,
    studentName: "Rishi Joshi",
    email: "rishijoshi@gmail.com",
    university: "Sheffield Hallam University",
    program: "Msc International Business Management",
    day: "1",
    pendingSince: "12 Aug, 2023"
};