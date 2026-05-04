import React, { useState } from 'react';
import config from '../config';

const OrderTotalPriceTab = () => {
    const [orderId, setOrderId] = useState('');
    const [orderData, setOrderData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationError, setValidationError] = useState('');

    const API_BASE_URL = `${config.api_base_url}/order/total-price`;

    const handleInputChange = (e) => {
        setOrderId(e.target.value);
        setValidationError('');
        setErrorMessages([]);
    };

    const validateOrderId = (id) => {
        const numId = Number(id);
        if (!id.trim()) return 'Поле ID заказа обязательно для заполнения';
        if (isNaN(numId)) return 'ID заказа должен быть числом';
        if (!Number.isInteger(numId)) return 'ID заказа должен быть целым числом';
        if (numId <= 0) return 'ID заказа должен быть больше 0';
        return null;
    };

    const formatTotalPrice = (price) => {
        if (price === undefined || price === null) return '—';
        return price.toFixed(2);
    };

    const fetchOrderTotalPrice = async () => {
        const idError = validateOrderId(orderId);
        if (idError) {
            setValidationError(idError);
            return;
        }

        setLoading(true);
        setErrorMessages([]);
        setOrderData(null);
        setValidationError('');

        try {
            const response = await fetch(`${API_BASE_URL}/${orderId.trim()}`, { method: 'GET' });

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
            }else {
                setOrderData(responseData);
            }
            setLoading(false);
        } catch (err) {
            console.error('Ошибка запроса:', err);
            if (err.messages && Array.isArray(err.messages)) {
                setErrorMessages(err.messages);
            } else {
                setErrorMessages([err.message || 'Не удалось загрузить данные заказа']);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        fetchOrderTotalPrice();
    };

    const tableFields = [
        { key: 'order_id', label: 'Id заказа' },
        { key: 'total_price', label: 'Цена заказа' }
    ];

    const formatCellValue = (key, value) => {
        if (key === 'total_price') {
            return formatTotalPrice(value);
        }
        return value ?? '—';
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Получить данные об общей стоимости заказа по ID</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="orderId" style={styles.label}>
                            ID заказа *
                        </label>
                        <input
                            type="text"
                            id="orderId"
                            value={orderId}
                            onChange={handleInputChange}
                            placeholder="Введите ID заказа (целое число > 0)"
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
                        {loading ? 'Загрузка...' : 'Получить данные о стоимости'}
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
            </div>

            {orderData && (
                <div style={styles.tableWrapper}>
                    <h3 style={styles.tableTitle}>Данные заказа (общая стоимость)</h3>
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
                                        {formatCellValue(field.key, orderData[field.key])}
                                    </td>
                                ))}
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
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
    },
    form: {
        padding: '15px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        marginBottom: '10px',
    },
    formGroup: {
        marginBottom: '15px',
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
    },
    buttonDisabled: {
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '4px',
        cursor: 'not-allowed',
    },
    errorBlock: {
        padding: '10px',
        backgroundColor: '#f8d7da',
        border: '1px solid #f5c6cb',
        borderRadius: '4px',
        color: '#721c24',
        marginTop: '10px',
    },
    errorList: {
        marginTop: '5px',
        marginBottom: '0',
        paddingLeft: '20px',
    },
    tableWrapper: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        overflow: 'hidden',
    },
    tableTitle: {
        marginTop: 0,
        marginBottom: '10px',
    },
    tableContainer: {
        flex: 1,
        overflowX: 'auto',
        overflowY: 'auto',
        border: '1px solid #e0e0e0',
        borderRadius: '4px',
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
        position: 'sticky',
        top: 0,
        zIndex: 1,
    },
    tableCell: {
        padding: '10px 12px',
        borderBottom: '1px solid #eee',
        verticalAlign: 'top',
    },
};

export default OrderTotalPriceTab;