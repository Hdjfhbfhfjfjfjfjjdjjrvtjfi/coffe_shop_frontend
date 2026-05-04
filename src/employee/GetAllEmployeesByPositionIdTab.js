import React, { useState } from 'react';
import config from "../config.json"

const GetAllEmployeesByPositionIdTab = () => {
    const [positionId, setPositionId] = useState('');
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/employee/all`;

    const handlePositionIdChange = (e) => {
        setPositionId(e.target.value);
        setValidationErrors(prev => ({ ...prev, positionId: '' }));
        setErrorMessages([]);
        setEmployees([]);
    };

    const validateForm = () => {
        const errors = {};

        if (!positionId.trim()) {
            errors.positionId = 'ID должности обязателен';
        } else {
            const pid = Number(positionId.trim());
            if (isNaN(pid) || !Number.isInteger(pid) || positionId.trim() !== String(pid)) {
                errors.positionId = 'ID должности должен быть целым положительным числом';
            } else if (pid < 1) {
                errors.positionId = 'ID должности должен быть больше 0';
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
        setEmployees([]);

        try {
            const response = await fetch(`${API_BASE_URL}/${positionId.trim()}`, {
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
                if (responseData && responseData.employees && Array.isArray(responseData.employees)) {
                    setEmployees(responseData.employees);
                } else {
                    setEmployees([]);
                }
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось получить список сотрудников']);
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
                <h2>Найти данные сотрудников по ID должности</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="positionId" style={styles.label}>ID должности *</label>
                        <input
                            type="text"
                            id="positionId"
                            value={positionId}
                            onChange={handlePositionIdChange}
                            placeholder="Введите ID должности"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.positionId && (
                            <div style={styles.validationError}>{validationErrors.positionId}</div>
                        )}
                        <div style={styles.hint}>Целое положительное число</div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Загрузка...' : 'Найти сотрудников'}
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

                {employees.length > 0 && (
                    <div style={styles.tableWrapper}>
                        <h3 style={styles.tableTitle}>Список сотрудников</h3>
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
                                {employees.map(emp => (
                                    <tr key={emp.employee_id}>
                                        {tableFields.map(field => (
                                            <td key={field.key} style={styles.tableCell}>
                                                {formatCellValue(field.key, emp[field.key])}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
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
        maxWidth: '800px',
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
    infoBlock: {
        padding: '10px',
        backgroundColor: '#e2e3e5',
        border: '1px solid #d6d8db',
        borderRadius: '4px',
        color: '#383d41',
        textAlign: 'center',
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
        minWidth: 500,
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

export default GetAllEmployeesByPositionIdTab;