import React, { useState } from 'react';
import config from "../config.json"

const UpdateProductTab = () => {
    const [productId, setProductId] = useState('');
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/product`;

    const handleProductIdChange = (e) => {
        setProductId(e.target.value);
        setValidationErrors(prev => ({ ...prev, productId: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleNameChange = (e) => {
        setName(e.target.value);
        setValidationErrors(prev => ({ ...prev, name: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handlePriceChange = (e) => {
        setPrice(e.target.value);
        setValidationErrors(prev => ({ ...prev, price: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateForm = () => {
        const errors = {};

        if (!productId.trim()) {
            errors.productId = 'ID товара обязателен';
        } else {
            const pid = Number(productId.trim());
            if (isNaN(pid) || !Number.isInteger(pid) || productId.trim() !== String(pid)) {
                errors.productId = 'ID товара должен быть целым положительным числом';
            } else if (pid < 1) {
                errors.productId = 'ID товара должен быть больше 0';
            }
        }

        if (!name.trim()) {
            errors.name = 'Название товара обязательно';
        } else if (name.length > 255) {
            errors.name = 'Название товара не должно превышать 255 символов';
        }

        if (!price.trim()) {
            errors.price = 'Цена обязательна';
        } else {
            const priceNum = parseFloat(price);
            if (isNaN(priceNum)) {
                errors.price = 'Цена должна быть числом';
            } else if (priceNum < 0) {
                errors.price = 'Цена не может быть отрицательной';
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const productData = {
            product_id: parseInt(productId.trim()),
            name: name.trim(),
            price: parseFloat(price)
        };

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/${productId.trim()}`, {
                method: 'PATCH',
                body: JSON.stringify(productData)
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
                let msg = 'Товар успешно обновлён';
                if (responseData && responseData.messages && responseData.messages.length > 0) {
                    msg = responseData.messages[0];
                }
                setSuccessMessage(msg);
                setProductId('');
                setName('');
                setPrice('');
                setValidationErrors({});
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось обновить товар']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Обновление товара</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="productId" style={styles.label}>ID товара *</label>
                        <input
                            type="text"
                            id="productId"
                            value={productId}
                            onChange={handleProductIdChange}
                            placeholder="Введите ID товара"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.productId && (
                            <div style={styles.validationError}>{validationErrors.productId}</div>
                        )}
                        <div style={styles.hint}>Целое положительное число</div>
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="name" style={styles.label}>Название товара *</label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={handleNameChange}
                            placeholder="Введите название товара"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.name && (
                            <div style={styles.validationError}>{validationErrors.name}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="price" style={styles.label}>Цена *</label>
                        <input
                            type="text"
                            id="price"
                            value={price}
                            onChange={handlePriceChange}
                            placeholder="Введите цену"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.price && (
                            <div style={styles.validationError}>{validationErrors.price}</div>
                        )}
                        <div style={styles.hint}>Неотрицательное число</div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Обновление...' : 'Обновить товар'}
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

                {successMessage && (
                    <div style={styles.successBlock}>
                        ✅ {successMessage}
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
    successBlock: {
        padding: '10px',
        backgroundColor: '#d4edda',
        border: '1px solid #c3e6cb',
        borderRadius: '4px',
        color: '#155724',
    },
};

export default UpdateProductTab;