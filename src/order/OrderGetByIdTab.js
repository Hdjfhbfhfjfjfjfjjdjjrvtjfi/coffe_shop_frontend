import React, { useState } from 'react';
import config from '../config';

const OrderGetByIdTab = () => {
    const [orderId, setOrderId] = useState('');
    const [orderData, setOrderData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationError, setValidationError] = useState('');

    const API_BASE_URL = `${config.api_base_url}/order`;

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

    const formatDate = (isoString) => {
        if (!isoString) return '—';
        const date = new Date(isoString);
        return date.toLocaleString();
    };

    const formatOrderItemIds = (ids) => {
        if (!ids || ids.length === 0) return '—';
        return ids.join(', ');
    };

    const fetchOrder = async () => {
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
            const response = await fetch(`${API_BASE_URL}/${orderId.trim()}`,{
                method: 'GET'
            });

            const responseData = await response.json().catch(() => null);
            setLoading(false);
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
            }else{
                setOrderData(responseData);
            }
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
        fetchOrder();
    };

    // Определяем поля для отображения в таблице (порядок как в DTO)
    const tableFields = [
        { key: 'order_id', label: 'ID заказа'},
        { key: 'created_at', label: 'Дата создания' },
        { key: 'status', label: 'Статус' },
        { key: 'employee_id', label: 'ID сотрудника' },
        { key: 'order_item_ids', label: 'ID элементов заказа' }
    ];

    // Функция для форматирования значения ячейки
    const formatCellValue = (key, value) => {
        switch (key) {
            case 'created_at':
                return formatDate(value);
            case 'order_item_ids':
                return formatOrderItemIds(value);
            default:
                return value ?? '—';
        }
    };

    return (
        <div style={styles.container}>
            <h2>Получение данных о заказе по ID</h2>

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
                    {loading ? 'Загрузка...' : 'Найти заказ'}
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
            {orderData && (
                <div style={styles.tableContainer}>
                    <h3>Данные заказа</h3>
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
            )}
        </div>
    );
};

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        min_width: '100vw',
        height: '100%',
        minHeight: '100vh',
        padding: '20px',
        boxSizing: 'border-box',
        fontFamily: 'Arial, sans-serif',
        backgroundColor: '#fff',
    },
    headerSection: {
        flexShrink: 0, // форма не сжимается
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
        flex: 1, // занимает всё оставшееся пространство
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0, // важно для корректного сжатия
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
        minWidth: '600px', // чтобы на узких экранах был горизонтальный скролл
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

export default OrderGetByIdTab;