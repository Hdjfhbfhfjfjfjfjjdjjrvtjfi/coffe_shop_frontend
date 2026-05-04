import React, { useState } from 'react';
import config from "../config.json"

const CreateWorkCardTab = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [issuedAt, setIssuedAt] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/work-card`;

    const handleCardNumberChange = (e) => {
        setCardNumber(e.target.value);
        setValidationErrors(prev => ({ ...prev, card_number: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleIssuedAtChange = (e) => {
        setIssuedAt(e.target.value);
        setValidationErrors(prev => ({ ...prev, issued_at: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleIsActiveChange = (e) => {
        setIsActive(e.target.value === 'true');
        setValidationErrors(prev => ({ ...prev, is_active: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateForm = () => {
        const errors = {};

        if (!cardNumber.trim()) {
            errors.card_number = 'Номер карты обязателен';
        } else if (cardNumber.length !== 16) {
            errors.card_number = 'Номер карты должен содержать ровно 16 символов';
        } else if (!/^\d+$/.test(cardNumber)) {
            errors.card_number = 'Номер карты должен состоять только из цифр';
        }

        const now = new Date();
        if (!issuedAt) {
            errors.issued_at = 'Дата выдачи обязательна';
        } else {
            const selectedDate = new Date(issuedAt);
            if (isNaN(selectedDate.getTime())) {
                errors.issued_at = 'Некорректная дата';
            } else if (selectedDate > now) {
                errors.issued_at = 'Дата выдачи не может быть в будущем';
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const workCardData = {
            work_card_id: "None",
            employee_id: "None",
            card_number: cardNumber.trim(),
            issued_at: issuedAt,
            is_active: isActive.toString().toLowerCase(),

        };

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                body: JSON.stringify(workCardData)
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
                if (responseData && Array.isArray(responseData.messages) && responseData.messages.length === 1)
                    setSuccessMessage(responseData.messages[0]);
                else
                    setSuccessMessage('Карта сотрудника успешно создана!');
                setCardNumber('');
                setIssuedAt('');
                setIsActive(true);
                setValidationErrors({});
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось создать карту']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Создание карты сотрудника</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="cardNumber" style={styles.label}>
                            Номер карты *
                        </label>
                        <input
                            type="text"
                            id="cardNumber"
                            value={cardNumber}
                            onChange={handleCardNumberChange}
                            placeholder="Введите 16 цифр"
                            style={styles.input}
                            disabled={loading}
                            maxLength="16"
                        />
                        {validationErrors.card_number && (
                            <div style={styles.validationError}>{validationErrors.card_number}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="issuedAt" style={styles.label}>
                            Дата выдачи карты *
                        </label>
                        <input
                            type="datetime-local"
                            id="issuedAt"
                            value={issuedAt}
                            onChange={handleIssuedAtChange}
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.issued_at && (
                            <div style={styles.validationError}>{validationErrors.issued_at}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="isActive" style={styles.label}>
                            Сотрудник на работе *
                        </label>
                        <select
                            id="isActive"
                            value={isActive}
                            onChange={handleIsActiveChange}
                            style={styles.select}
                            disabled={loading}
                        >
                            <option value="true">Да</option>
                            <option value="false">Нет</option>
                        </select>
                        {validationErrors.is_active && (
                            <div style={styles.validationError}>{validationErrors.is_active}</div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Создание...' : 'Создать карту'}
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
        backgroundColor: '#28a745',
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

export default CreateWorkCardTab;