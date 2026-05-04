import React, { useState } from 'react';
import config from "../config.json";

const GetOrderItemByQuantityAndProductIdTab = () => {
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [responseData, setResponseData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/order-item/quantity`;
    const API_URL_TAIL = "/product"

    const handleProductIdChange = (e) => {
        setProductId(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setResponseData(null);
    };

    const handleQuantityChange = (e) => {
        setQuantity(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setResponseData(null);
    };

    const isValidIntegerString = (str) => {
        const trimmed = str.trim();
        if (trimmed === '') return false;
        const num = Number(trimmed);
        return !isNaN(num) && Number.isInteger(num) && trimmed === String(num);
    };

    const validateForm = () => {
        let is_valid = true
        const pidRaw = productId;
        const qtyRaw = quantity;
        const errors = {}
        if (!pidRaw.trim()) {
            errors.product_id = 'ID товара обязателен';
            is_valid &&= false
        }
        if (!isValidIntegerString(pidRaw)) {
            errors.product_id = 'ID товара должен быть целым положительным числом';
            is_valid &&= false
        }
        const pidNum = Number(pidRaw.trim());
        if (pidNum < 1) {
            errors.product_id = 'ID товара должен быть больше 0';
            is_valid &&= false
        }

        if (!qtyRaw.trim()) {
            errors.quantity = 'Количество обязательно';
            is_valid &&= false
        }
        if (!isValidIntegerString(qtyRaw)) {
            errors.quantity = 'Количество должно быть целым неотрицательным числом';
            is_valid &&= false
        }
        const qtyNum = Number(qtyRaw.trim());
        if (qtyNum < 0) {
            errors.quantity = 'Количество не может быть отрицательным';
            is_valid &&= false
        }
        setValidationErrors(errors);
        return is_valid;
    };

    const submitOrderItem = async () => {
        if (!validateForm()) return;

        setLoading(true);
        setErrorMessages([]);
        setResponseData(null);

        try {
            const response = await fetch(`${API_BASE_URL}/${quantity.trim()}${API_URL_TAIL}/${productId.trim()}`, {
                method: 'GET'
            });

            const responseDataJson = await response.json().catch(() => null);

            if (!response.ok) {
                let messages = [];
                if (responseDataJson && Array.isArray(responseDataJson.messages)) {
                    messages = responseDataJson.messages;
                } else if (responseDataJson && responseDataJson.message) {
                    messages = [responseDataJson.message];
                } else {
                    messages = [`Ошибка сервера: ${response.status}`];
                }
                setErrorMessages(messages);
            } else {
                setResponseData(responseDataJson);
            }
        } catch (err) {
            setErrorMessages([err.message || 'Не удалось отправить данные']);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        submitOrderItem();
    };

    const tableFields = [
        { key: 'order_item_id', label: 'ID части заказа' },
        { key: 'product_id', label: 'ID товара' },
        { key: 'quantity', label: 'Количество товара' }
    ];

    const formatCellValue = (key, value) => {
        if (value === null || value === undefined) return '—';
        return value;
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Получение данных об элементе заказа по ID товара и количеству товара</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>ID товара *</label>
                        <input
                            type="text"
                            value={productId}
                            onChange={handleProductIdChange}
                            placeholder="Введите ID товара (целое число > 0)"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.product_id &&
                            <div style={styles.validationError}>{validationErrors.product_id}</div>}
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Количество *</label>
                        <input
                            type="text"
                            value={quantity}
                            onChange={handleQuantityChange}
                            placeholder="Введите количество (целое неотрицательное)"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.quantity && <div style={styles.validationError}>{validationErrors.quantity}</div>}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Отправка...' : 'Найти элемент заказа'}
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

                {responseData && (
                    <div style={styles.tableWrapper}>
                        <h3 style={styles.tableTitle}>Полученные данные</h3>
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
                                            {formatCellValue(field.key, responseData[field.key])}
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
        minWidth: 400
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

export default GetOrderItemByQuantityAndProductIdTab;