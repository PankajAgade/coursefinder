import styles from "./Dashboard.module.scss";

const list = [
    {
        count: 18,
        label: "Condition",
        bottomLabel: "Offer Letter",
        fontColor: "#226CF5",
        backgroundColor: "#D4E3FF",
        bottomLabelBorderColor: "#9CBDFB"
    },
    {
        count: 22,
        label: "Un-Conditional",
        bottomLabel: "Offer Letter",
        fontColor: "#41A155",
        backgroundColor: "#EBFFEF",
        bottomLabelBorderColor: "#B3EDC0"
    },
    {
        count: 30,
        label: "Payment Received",
        bottomLabel: "All Country",
        fontColor: "#EBB925",
        backgroundColor: "#FFF6DB",
        bottomLabelBorderColor: "#FEE598"
    },
    {
        count: 8,
        label: "Payment Received",
        bottomLabel: "Offer Letter",
        fontColor: "#FF2E42",
        backgroundColor: "#FFF0F2",
        bottomLabelBorderColor: "#FDCED5"
    },
    {
        count: 8,
        label: "VISA Received",
        bottomLabel: "Offer Letter",
        fontColor: "#616262",
        backgroundColor: "#EEEEEE",
        bottomLabelBorderColor: "#D2D2D2"
    }
];

export default function NumberCardSection() {
    return (
        <div className={styles.numberCardSection}>
            {list.map((item, index) => (
                <div
                    key={index}
                    className={styles.numberCard}
                    style={{ backgroundColor: item.backgroundColor }}
                >
                    <p style={{ color: item.fontColor }} className={styles.count}>{item.count}</p>
                    <p className={styles.label}>{item.label}</p>

                    <div className={styles.bottomLabel} style={{ borderColor: item.bottomLabelBorderColor, color: item.fontColor }}>{item.bottomLabel}</div>
                </div>
            ))}
        </div>
    );
}