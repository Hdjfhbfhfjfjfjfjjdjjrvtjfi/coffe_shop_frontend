import React, { useState } from 'react';
import config from '../config';

const UpdateOrderTab = () => {
    const [orderId, setOrderId] = useState('');
    const [createdAt, setCreatedAt] = useState('');
    const [status, setStatus] = useState('active');
    const [employeeId, setEmployeeId] = useState('');
    const [orderItemIdsInput, setOrderItemIdsInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/order`;

    const handleOrderIdChange = (e) => setOrderId(e.target.value);
    const handleCreatedAtChange = (e) => setCreatedAt(e.target.value);
    const handleStatusChange = (e) => setStatus(e.target.value);
    const handleEmployeeIdChange = (e) => setEmployeeId(e.target.value);
    const handleOrderItemIdsChange = (e) => setOrderItemIdsInput(e.target.value);

    const validateForm = () => {
        const errors = {};

        const orderIdNum = Number(orderId);
        if (!orderId) {
            errors.order_id = 'ID заказа обязателен';
        } else if (isNaN(orderIdNum) || !Number.isInteger(orderIdNum) || orderIdNum <= 0) {
            errors.order_id = 'ID заказа должен быть целым числом больше 0';
        }

        const now = new Date();
        if (!createdAt) {
            errors.created_at = 'Дата и время создания обязательны';
        } else {
            const selectedDate = new Date(createdAt);
            if (isNaN(selectedDate.getTime())) {
                errors.created_at = 'Некорректная дата';
            } else if (selectedDate > now) {
                errors.created_at = 'Дата создания не может быть в будущем';
            }
        }

        if (!status) errors.status = 'Статус обязателен';

        const empIdNum = Number(employeeId);
        if (!employeeId) {
            errors.employee_id = 'ID сотрудника обязателен';
        } else if (isNaN(empIdNum) || !Number.isInteger(empIdNum) || empIdNum <= 0) {
            errors.employee_id = 'ID сотрудника должен быть целым числом больше 0';
        }

        if (!orderItemIdsInput.trim()) {
            errors.order_item_ids = 'Список ID элементов заказа обязателен';
        } else {
            const parts = orderItemIdsInput.split(',').map(p => p.trim());
            for (let part of parts) {
                const id = Number(part);
                if (isNaN(id) || !Number.isInteger(id) || id <= 0) {
                    errors.order_item_ids = 'Все ID элементов должны быть целыми числами больше 0';
                    break;
                }
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessages([]);
        setSuccessMessage('');

        if (!validateForm()) return;

        const orderData = {
            order_id: parseInt(orderId, 10),
            created_at: createdAt,
            status: status,
            employee_id: parseInt(employeeId, 10),
            order_item_ids: orderItemIdsInput.split(',').map(p => parseInt(p.trim(), 10))
        };

        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/${orderId.trim()}`, {
                method: 'PATCH',
                body: JSON.stringify(orderData)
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
                let msg = "Заказ успешно обновлён"
                if (responseData && Array.isArray(responseData.messages) && responseData.messages.length > 0){
                    msg = responseData.messages[0];
                }
                setSuccessMessage(msg);
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось обновить данные']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Обновление заказа</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="orderId" style={styles.label}>
                            ID заказа *
                        </label>
                        <input
                            type="number"
                            id="orderId"
                            value={orderId}
                            onChange={handleOrderIdChange}
                            placeholder="Целое число > 0"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.order_id && (
                            <div style={styles.validationError}>{validationErrors.order_id}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="createdAt" style={styles.label}>
                            Дата и время создания заказа *
                        </label>
                        <input
                            type="datetime-local"
                            id="createdAt"
                            value={createdAt}
                            onChange={handleCreatedAtChange}
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.created_at && (
                            <div style={styles.validationError}>{validationErrors.created_at}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="status" style={styles.label}>
                            Статус *
                        </label>
                        <select
                            id="status"
                            value={status}
                            onChange={handleStatusChange}
                            style={styles.select}
                            disabled={loading}
                        >
                            <option value="active">active</option>
                            <option value="completed">completed</option>
                            <option value="canceled">canceled</option>
                        </select>
                        {validationErrors.status && (
                            <div style={styles.validationError}>{validationErrors.status}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="employeeId" style={styles.label}>
                            ID сотрудника *
                        </label>
                        <input
                            type="number"
                            id="employeeId"
                            value={employeeId}
                            onChange={handleEmployeeIdChange}
                            placeholder="Целое число > 0"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.employee_id && (
                            <div style={styles.validationError}>{validationErrors.employee_id}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="orderItemIds" style={styles.label}>
                            ID элементов заказа (через запятую) *
                        </label>
                        <input
                            type="text"
                            id="orderItemIds"
                            value={orderItemIdsInput}
                            onChange={handleOrderItemIdsChange}
                            placeholder="Например: 101, 202, 303"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.order_item_ids && (
                            <div style={styles.validationError}>{validationErrors.order_item_ids}</div>
                        )}
                        <div style={styles.hint}>
                            Введите целые числа, разделённые запятыми (каждое >0)
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Обновление...' : 'Обновить заказ'}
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
    select: {
        width: '100%',
        padding: '8px 12px',
        fontSize: '16px',
        border: '1px solid #ccc',
        borderRadius: '4px',
        boxSizing: 'border-box',
        backgroundColor: 'white',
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

export default UpdateOrderTab;