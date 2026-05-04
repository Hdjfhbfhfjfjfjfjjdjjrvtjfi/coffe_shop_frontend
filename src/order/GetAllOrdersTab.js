import React, { useState, useEffect } from 'react';
import config from "../config.json"

const GetAllOrdersTab = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);

    const API_BASE_URL = `${config.api_base_url}/order/all`;

    const fetchOrders = async () => {
        setLoading(true);
        setErrorMessages([]);
        try {
            const response = await fetch(API_BASE_URL, {method: 'GET'});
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
                let ordersList = [];
                if (responseData && Array.isArray(responseData.orders)) {
                    ordersList = responseData.orders;
                } else if (Array.isArray(responseData)) {
                    ordersList = responseData;
                } else {
                    throw new Error('Неожиданный формат данных');
                }
                setOrders(ordersList);
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось загрузить список заказов']);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const formatDate = (isoString) => {
        if (!isoString) return '—';
        const date = new Date(isoString);
        return date.toLocaleString();
    };

    const formatOrderItemIds = (ids) => {
        if (!ids || ids.length === 0) return '—';
        return ids.join(', ');
    };

    const tableFields = [
        { key: 'order_id', label: 'ID заказа' },
        { key: 'created_at', label: 'Дата создания' },
        { key: 'status', label: 'Статус' },
        { key: 'employee_id', label: 'ID сотрудника' },
        { key: 'order_item_ids', label: 'ID позиций заказа' }
    ];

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
            <div style={styles.headerSection}>
                <h2>Список заказов</h2>
                <button
                    onClick={fetchOrders}
                    disabled={loading}
                    style={loading ? styles.buttonDisabled : styles.button}
                >
                    {loading ? 'Обновление...' : 'Обновить список'}
                </button>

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

            {loading && !orders.length && <div style={styles.loading}>Загрузка...</div>}

            {!loading && orders.length === 0 && !errorMessages.length && (
                <div style={styles.noData}>Нет данных о заказах</div>
            )}

            {orders.length > 0 && (
                <div style={styles.tableWrapper}>
                    <h3 style={styles.tableTitle}>Все заказы</h3>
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
                            {orders.map((order, idx) => (
                                <tr key={idx} style={styles.tableRow}>
                                    {tableFields.map((field) => (
                                        <td key={field.key} style={styles.tableCell}>
                                            {formatCellValue(field.key, order[field.key])}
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
    button: {
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '4px',
        cursor: 'pointer',
        marginBottom: '15px',
    },
    buttonDisabled: {
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '4px',
        cursor: 'not-allowed',
        marginBottom: '15px',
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
    loading: {
        textAlign: 'center',
        padding: '20px',
        fontSize: '16px',
        color: '#666',
    },
    noData: {
        textAlign: 'center',
        padding: '20px',
        fontSize: '16px',
        color: '#999',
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
        minWidth: '600px',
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
    tableRow: {
        borderBottom: '1px solid #eee',
    },
    tableCell: {
        padding: '10px 12px',
        verticalAlign: 'top',
    },
};

export default GetAllOrdersTab;