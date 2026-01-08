import CustomSelect from '../../components/CustomSelect/CustomSelect';
import calendarImg from '../../assets/images/calendar.png';
import calendarWithTickImg from '../../assets/images/calendarWithTick.png';
import bankImg from '../../assets/images/bank.png';
import styles from "./Dashboard.module.scss";

export default function FilterBar() {
    return (
        <div
            className="d-flex align-items-center gap-3 p-4 bg-white flex-wrap"
            style={{boxShadow: "0px 1px 20px 0px #0000000F", borderRadius: "8px"}}
        >
            <div className={styles.filterInput}>
                <CustomSelect
                    icon={calendarImg}
                    label="Year"
                    value={""}
                    options={[{ label: '2025', value: '2025' }, { label: '2026', value: '2026' }]}
                />
            </div>

            <div className={styles.filterInput}>
                <CustomSelect
                    icon={calendarImg}
                    label="Date Created"
                    value={""}
                    options={[{ label: 'Last 7 Days', value: '7days' }, { label: 'Last 30 Days', value: '30days' }]}
                />
            </div>

            <div className={styles.filterInput}>
                <CustomSelect
                    icon={calendarWithTickImg}
                    label="Select intake"
                    value={""}
                    options={[{ label: 'Intake 1', value: 'intake1' }, { label: 'Intake 2', value: 'intake2' }]}
                />
            </div>

            <div className={styles.filterInput}>
                <CustomSelect
                    icon={bankImg}
                    label="Countries"
                    value={""}
                    options={[{ label: 'India', value: 'india' }, { label: 'USA', value: 'usa' }]}
                />
            </div>

            <button className="btn btn-outline-primary px-4 rounded-2 fw-medium">
                Apply Filters
            </button>
        </div>
    );
}