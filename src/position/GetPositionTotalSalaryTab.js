import React, { useState } from 'react';
import config from "../config.json"

const GetPositionTotalSalaryTab = () => {
    const [positionId, setPositionId] = useState('');
    const [totalSalaryData, setTotalSalaryData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationError, setValidationError] = useState('');

    const API_BASE_URL = `${config.api_base_url}/position/total-salary`;

    const handlePositionIdChange = (e) => {
        setPositionId(e.target.value);
        setValidationError('');
        setErrorMessages([]);
        setTotalSalaryData(null);
    };

    const validatePositionId = () => {
        const numId = Number(positionId);
        if (!positionId.trim()) {
            setValidationError('ID должности обязателен для заполнения');
            return false;
        }
        if (isNaN(numId)) {
            setValidationError('ID должности должен быть числом');
            return false;
        }
        if (!Number.isInteger(numId)) {
            setValidationError('ID должности должен быть целым числом');
            return false;
        }
        if (numId <= 0) {
            setValidationError('ID должности должен быть больше 0');
            return false;
        }
        return true;
    };

    const fetchTotalSalary = async () => {
        if (!validatePositionId()) return;

        setLoading(true);
        setErrorMessages([]);
        setTotalSalaryData(null);

        try {
            const response = await fetch(`${API_BASE_URL}/${positionId.trim()}`, {
                method: 'GET',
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
                setTotalSalaryData(responseData);
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось получить данные']);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchTotalSalary();
    };

    const formatTotalSalary = (value) => {
        if (value === undefined || value === null) return '—';
        return value.toFixed(2);
    };

    const tableFields = [
        { key: 'position_id', label: 'ID должности' },
        { key: 'total_salary', label: 'Общая зарплата' }
    ];

    const formatCellValue = (key, value) => {
        if (key === 'total_salary') return formatTotalSalary(value);
        return value ?? '—';
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Общая зарплата сотрудников на должности</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="positionId" style={styles.label}>
                            ID должности *
                        </label>
                        <input
                            type="text"
                            id="positionId"
                            value={positionId}
                            onChange={handlePositionIdChange}
                            placeholder="Введите ID должности (целое число > 0)"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationError && (
                            <div style={styles.validationError}>
                                {validationError}
                            </div>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Загрузка...' : 'Показать общую зарплату сотрудников'}
                    </button>
                </form>

                {errorMessages.length > 0 && (
                    <div style={styles.errorBlock}>
                        <strong>❌ Ошибки:</strong>
                        <ul style={styles.errorList}>
                            {errorMessages.map((msg, idx) => (
                                <li key={idx}>{msg}</li>
                            ))}
                        </ul>
                    </div>
                )}

                {totalSalaryData && (
                    <div style={styles.tableWrapper}>
                        <h3 style={styles.tableTitle}>Данные о зарплате</h3>
                        <div style={styles.tableContainer}>
                            <table style={styles.table}>
                                <thead>
                                <tr>
                                    {tableFields.map((field) => (
                                        <th key={field.key} style={styles.tableHeader}>
                                            {field.label}
                                        </th>
                                    ))}
                                </tr>
                                </thead>
                                <tbody>
                                <tr>
                                    {tableFields.map((field) => (
                                        <td key={field.key} style={styles.tableCell}>
                                            {formatCellValue(field.key, totalSalaryData[field.key])}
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
        overflowX: 'auto',
    },
        tableTitle: {
        marginTop: 0,
        marginBottom: '10px',
    },
        tableContainer: {
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
        overflowX: 'auto',
    },
        table: {
        width: '100%',
        borderCollapse: 'collapse',
        minWidth: '300px',
    },
        tableHeader: {
        backgroundColor: '#f2f2f2',
        padding: '12px',
        textAlign: 'left',
        borderBottom: '2px solid #ddd',
        fontWeight: 'bold',
    },
        tableCell: {
        padding: '10px 12px',
        borderBottom: '1px solid #eee',
        verticalAlign: 'top',
    },
};
export default GetPositionTotalSalaryTab;