import React from 'react';
import styles from './CustomSelect.module.scss';

const CustomSelect = ({ icon, label, options = [], value, onChange, id }) => {
    return (
        <div className={`${styles.selectContainer} input-group`}>
            <span className={`${styles.iconWrapper} input-group-text bg-white border-end-0`}>
                {icon && <img src={icon} alt="" width="18" height="18" />}
            </span>

            <select
                className={`${styles.selectInput} form-select border-start-0 shadow-none`}
                id={id}
                value={value}
                onChange={onChange}
            >
                <option value="" disabled hidden>{label}</option>
                {options.map((opt, index) => (
                    <option key={index} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );
};

export default CustomSelect;