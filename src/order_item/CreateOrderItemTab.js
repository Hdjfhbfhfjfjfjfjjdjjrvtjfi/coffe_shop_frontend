import React, { useState } from 'react';
import config from "../config.json"

const CreateOrderItemTab = () => {
    const [productId, setProductId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/order-item`;

    const handleProductIdChange = (e) => {
        setProductId(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleQuantityChange = (e) => {
        setQuantity(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateForm = () => {
        const errors = {};
        const prodIdNum = Number(productId);
        if (!productId.trim()) {
            errors.product_id = 'ID товара обязателен';
        } else if (isNaN(prodIdNum) || !Number.isInteger(prodIdNum) || prodIdNum <= 0) {
            errors.product_id = 'ID товара должен быть целым числом > 0';
        }
        const qtyNum = Number(quantity);
        if (!quantity.trim()) {
            errors.quantity = 'Количество обязательно';
        } else if (isNaN(qtyNum) || !Number.isInteger(qtyNum)) {
            errors.quantity = 'Количество должно быть целым числом';
        } else if (qtyNum < 0) {
            errors.quantity = 'Количество не может быть отрицательным';
        }
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const orderItemData = {
            order_item_id: "None",
            product_id: Number(productId),
            quantity: Number(quantity)
        };

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                body: JSON.stringify(orderItemData)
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
                let successMsg = 'Элемент заказа успешно создан';
                if (responseData && Array.isArray(responseData.messages) && responseData.messages.length > 0) {
                    successMsg = responseData.messages[0];
                } else if (responseData && responseData.message) {
                    successMsg = responseData.message;
                }
                setSuccessMessage(successMsg);
                setProductId('');
                setQuantity('');
                setValidationErrors({});
            }
        } catch (err) {
            setErrorMessages([err.message || 'Не удалось создать элемент заказа']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Создание элемента заказа</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>ID товара *</label>
                        <input
                            type="text"
                            value={productId}
                            onChange={handleProductIdChange}
                            placeholder="Введите ID товара > 0"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.product_id && (
                            <div style={styles.validationError}>{validationErrors.product_id}</div>
                        )}
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Количество товара *</label>
                        <input
                            type="text"
                            value={quantity}
                            onChange={handleQuantityChange}
                            placeholder="Целое неотрицательное число"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.quantity && (
                            <div style={styles.validationError}>{validationErrors.quantity}</div>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Создание...' : 'Создать элемент заказа'}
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
                {successMessage && (
                    <div style={styles.successBlock}>✅ {successMessage}</div>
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
        backgroundColor: '#28a745',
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
    successBlock: {
        padding: 10,
        backgroundColor: '#d4edda',
        border: '1px solid #c3e6cb',
        borderRadius: 4,
        color: '#155724'
    }
};

export default CreateOrderItemTab;