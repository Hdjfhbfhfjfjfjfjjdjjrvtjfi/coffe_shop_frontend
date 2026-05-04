import React, { useState } from 'react';
import config from "../config.json"

const GetEmployeeByIdTab = () => {
    const [employeeId, setEmployeeId] = useState('');
    const [employeeData, setEmployeeData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/employee`;

    const handleEmployeeIdChange = (e) => {
        setEmployeeId(e.target.value);
        setValidationErrors(prev => ({ ...prev, employeeId: '' }));
        setErrorMessages([]);
        setEmployeeData(null);
    };

    const validateForm = () => {
        const errors = {};

        if (!employeeId.trim()) {
            errors.employeeId = 'ID сотрудника обязателен';
        } else {
            const eid = Number(employeeId.trim());
            if (isNaN(eid) || !Number.isInteger(eid) || employeeId.trim() !== String(eid)) {
                errors.employeeId = 'ID сотрудника должен быть целым положительным числом';
            } else if (eid < 1) {
                errors.employeeId = 'ID сотрудника должен быть больше 0';
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        setLoading(true);
        setErrorMessages([]);
        setEmployeeData(null);

        try {
            const response = await fetch(`${API_BASE_URL}/${employeeId.trim()}`, {
                method: 'GET'
            });

            const responseData = await response.json().catch(() => null);

            if (!response.ok) {
                let messages = [];
                if (responseData && Array.isArray(responseData.messages)) {
                    messages = responseData.messages;
                } else if (responseData && responseData.message) {
                    messages = [responseData.message];
                } else {
                    messages = [`Ошибка сервера: ${response.status}`];
                }
                setErrorMessages(messages);
            } else {
                setEmployeeData(responseData);
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось получить данные']);
        } finally {
            setLoading(false);
        }
    };

    const tableFields = [
        { key: 'employee_id', label: 'ID сотрудника' },
        { key: 'fullname', label: 'ФИО' },
        { key: 'position_id', label: 'ID должности' },
        { key: 'work_card_id', label: 'ID карты сотрудника' }
    ];

    const formatCellValue = (key, value) => {
        if (value === null || value === undefined) return '—';
        return value;
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Получение данных сотрудника по ID</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="employeeId" style={styles.label}>ID сотрудника *</label>
                        <input
                            type="text"
                            id="employeeId"
                            value={employeeId}
                            onChange={handleEmployeeIdChange}
                            placeholder="Введите ID сотрудника"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.employeeId && (
                            <div style={styles.validationError}>{validationErrors.employeeId}</div>
                        )}
                        <div style={styles.hint}>Целое положительное число</div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Загрузка...' : 'Найти сотрудника'}
                    </button>
                </form>

                {errorMessages.length > 0 && (
                    <div style={styles.errorBlock}>
                        <strong>❌ Ошибки сервера:</strong>
                        <ul style={styles.errorList}>
                            {errorMessages.map((msg, idx) => (
                                <li key={idx}>{msg}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {employeeData && (
                    <div style={styles.tableWrapper}>
                        <h3 style={styles.tableTitle}>Данные сотрудника</h3>
                        <div style={styles.tableContainer}>
                            <table style={styles.table}>
                                <thead>
                                <tr>
                                    {tableFields.map(field => (
                                        <th key={field.key} style={styles.tableHeader}>{field.label}</th>
                                    ))}
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    {tableFields.map(field => (
                                        <td key={field.key} style={styles.tableCell}>
                                            {formatCellValue(field.key, employeeData[field.key])}
                                        </td>
                                    ))}
                                </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        minHeight: '100vh',
        padding: '20px',
        boxSizing: 'border-box',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#fff',
    },
    headerSection: {
        flexShrink: 0,
        marginBottom: '20px',
        maxWidth: '600px',
        margin: '0 auto',
        width: '100%',
    },
    form: {
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        marginBottom: '20px',
    },
    formGroup: {
        marginBottom: '20px',
    },
    label: {
        display: 'block',
        marginBottom: '5px',
        fontWeight: 'bold',
    },
    input: {
        width: '100%',
        padding: '8px 12px',
        fontSize: '16px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        boxSizing: 'border-box',
    },
    validationError: {
        color: '#d9534f',
        fontSize: '14px',
        marginTop: '5px',
    },
    hint: {
        fontSize: '12px',
        color: '#666',
        marginTop: '5px',
    },
    button: {
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '4px',
        cursor: 'pointer',
        width: '100%',
    },
    buttonDisabled: {
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '4px',
        cursor: 'not-allowed',
        width: '100%',
    },
    errorBlock: {
        padding: '10px',
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        borderRadius: '4px',
        color: '#721c24',
        marginBottom: '20px',
    },
    errorList: {
        marginTop: '5px',
        marginBottom: '0',
        paddingLeft: '20px',
    },
    tableWrapper: {
        marginTop: '20px',
    },
    tableTitle: {
        marginTop: 0,
        marginBottom: 10,
    },
    tableContainer: {
        border: '1px solid #e0e0e0',
        borderRadius: 4,
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        minWidth: 400,
    },
    tableHeader: {
        backgroundColor: '#f2f2f2',
        padding: 12,
        textAlign: 'left',
        borderBottom: '2px solid #ddd',
        fontWeight: 'bold',
    },
    tableCell: {
        padding: '10px 12px',
        borderBottom: '1px solid #eee',
    },
};

export default GetEmployeeByIdTab;