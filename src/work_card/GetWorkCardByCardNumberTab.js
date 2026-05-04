import React, { useState } from 'react';
import config from "../config.json"

const GetWorkCardByCardNumberTab = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [cardData, setCardData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationError, setValidationError] = useState('');

    const API_BASE_URL = `${config.api_base_url}/work-card/card-number`;

    const handleCardNumberChange = (e) => {
        setCardNumber(e.target.value);
        setValidationError('');
        setErrorMessages([]);
        setCardData(null);
    };

    const validateCardNumber = () => {
        const num = cardNumber.trim();
        if (!num) {
            setValidationError('Номер карты обязателен');
            return false;
        }
        if (!/^\d+$/.test(num)) {
            setValidationError('Номер карты должен состоять только из цифр');
            return false;
        }
        if (num.length !== 16) {
            setValidationError('Номер карты должен содержать ровно 16 цифр');
            return false;
        }
        return true;
    };

    const fetchCard = async () => {
        if (!validateCardNumber()) return;
        setLoading(true);
        setErrorMessages([]);
        setCardData(null);
        try {
            const response = await fetch(`${API_BASE_URL}/${cardNumber.trim()}`, {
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
                setCardData(responseData);
            }
        } catch (err) {
            setErrorMessages([err.message || 'Не удалось получить данные']);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchCard();
    };

    const formatDate = (isoString) => {
        if (!isoString) return '—';
        return new Date(isoString).toLocaleString();
    };

    const tableFields = [
        { key: 'work_card_id', label: 'ID карты' },
        { key: 'card_number', label: 'Номер карты' },
        { key: 'issued_at', label: 'Дата выдачи' },
        { key: 'is_active', label: 'Сотрудник на работе' },
        { key: 'employee_id', label: 'ID сотрудника' }
    ];

    const formatCellValue = (key, value) => {
        if (key === 'issued_at') return formatDate(value);
        if (key === 'is_active') return value ? 'Да' : 'Нет';
        return value ?? '—';
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Поиск карты сотрудника по её номеру</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Номер карты (16 цифр) *</label>
                        <input
                            type="text"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            placeholder="Введите 16 цифр"
                            style={styles.input}
                            disabled={loading}
                            maxLength="16"
                        />
                        {validationError && <div style={styles.validationError}>{validationError}</div>}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Загрузка...' : 'Найти карту'}
                    </button>
                </form>
                {errorMessages.length > 0 && (
                    <div style={styles.errorBlock}>
                        <strong>❌ Ошибки:</strong>
                        <ul style={styles.errorList}>
                            {errorMessages.map((msg, idx) => <li key={idx}>{msg}</li>)}
                        </ul>
                    </div>
                )}
                {cardData && (
                    <div style={styles.tableWrapper}>
                        <h3 style={styles.tableTitle}>Данные карты</h3>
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
                                            {formatCellValue(field.key, cardData[field.key])}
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
        minHeight: '100vh',
        padding: 20,
        boxSizing: 'border-box',
        fontFamily: 'Arial',
        backgroundColor: '#fff'
    },
    headerSection: {
        maxWidth: 600,
        margin: '0 auto',
        width: '100%'
    },
    form: {
        padding: 20,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        marginBottom: 20
    },
    formGroup: {
        marginBottom: 20
    },
    label: {
        display: 'block',
        marginBottom: 5,
        fontWeight: 'bold'
    },
    input: {
        width: '100%',
        padding: '8px 12px',
        fontSize: 16,
        border: '1px solid #ccc',
        borderRadius: 4,
        boxSizing: 'border-box'
    },
    validationError: {
        color: '#d9534f',
        fontSize: 14,
        marginTop: 5
    },
    button: {
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: 16,
        borderRadius: 4,
        cursor: 'pointer',
        width: '100%'
    },
    buttonDisabled: {
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: 16,
        borderRadius: 4,
        cursor: 'not-allowed',
        width: '100%'
    },
    errorBlock: {
        padding: 10,
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        borderRadius: 4,
        color: '#721c24',
        marginBottom: 20
    },
    errorList: {
        marginTop: 5,
        marginBottom: 0,
        paddingLeft: 20
    },
    tableWrapper: {
        marginTop: 20
    },
    tableTitle: {
        marginTop: 0,
        marginBottom: 10
    },
    tableContainer: {
        border: '1px solid #e0e0e0',
        borderRadius: 4,
        overflowX: 'auto'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        minWidth: 500
    },
    tableHeader: {
        backgroundColor: '#f2f2f2',
        padding: 12,
        textAlign: 'left',
        borderBottom: '2px solid #ddd',
        fontWeight: 'bold'
    },
    tableCell: {
        padding: '10px 12px',
        borderBottom: '1px solid #eee'
    }
};

export default GetWorkCardByCardNumberTab;