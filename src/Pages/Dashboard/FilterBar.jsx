import { useState } from 'react';
import CustomSelect from '../../components/CustomSelect/CustomSelect';
import calendarImg from '../../assets/images/calendar.png';
import calendarWithTickImg from '../../assets/images/calendarWithTick.png';
import bankImg from '../../assets/images/bank.png';
import styles from "./Dashboard.module.scss";

export default function FilterBar() {

    const [year, setYear] = useState("");
    const [dateCreated, setdateCreated] = useState("");
    const [intake, setIntake] = useState("");
    const [country, setCountry] = useState("");

    return (
        <div
            className="d-flex align-items-center gap-3 p-4 bg-white flex-wrap"
            style={{boxShadow: "0px 1px 20px 0px #0000000F", borderRadius: "8px"}}
        >
            <div className={styles.filterInput}>
                <CustomSelect
                    icon={calendarImg}
                    label="Year"
                    value={year}
                    options={[{ label: '2025', value: '2025' }, { label: '2026', value: '2026' }]}
                    onChange={(e) => {
                        if (e?.target.value) {
                            setYear(e?.target.value);
                        }
                    }}
                />
            </div>

            <div className={styles.filterInput}>
                <CustomSelect
                    icon={calendarImg}
                    label="Date Created"
                    value={dateCreated}
                    options={[{ label: 'Last 7 Days', value: '7days' }, { label: 'Last 30 Days', value: '30days' }]}
                    onChange={(e) => {
                        if (e?.target.value) {
                            setdateCreated(e?.target.value);
                        }
                    }}
                />
            </div>

            <div className={styles.filterInput}>
                <CustomSelect
                    icon={calendarWithTickImg}
                    label="Select intake"
                    value={intake}
                    options={[{ label: 'Intake 1', value: 'intake1' }, { label: 'Intake 2', value: 'intake2' }]}
                    onChange={(e) => {
                        if (e?.target.value) {
                            setIntake(e?.target.value);
                        }
                    }}
                />
            </div>

            <div className={styles.filterInput}>
                <CustomSelect
                    icon={bankImg}
                    label="Countries"
                    value={country}
                    options={[{ label: 'India', value: 'india' }, { label: 'USA', value: 'usa' }]}
                    onChange={(e) => {
                        if (e?.target.value) {
                            setCountry(e?.target.value);
                        }
                    }}
                />
            </div>

            <button className="btn btn-outline-primary px-4 rounded-2 fw-medium">
                Apply Filters
            </button>
        </div>
    );
}