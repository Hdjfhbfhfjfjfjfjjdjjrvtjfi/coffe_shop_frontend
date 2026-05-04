import React, { useState } from 'react';
import config from "../config.json"

const UpdateWorkCardTab = () => {
    const [workCardId, setWorkCardId] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [issuedAt, setIssuedAt] = useState('');
    const [isActive, setIsActive] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/work-card`;

    const handleWorkCardIdChange = (e) => {
        setWorkCardId(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setSuccessMessage('');
    };
    const handleCardNumberChange = (e) => {
        setCardNumber(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setSuccessMessage('');
    };
    const handleIssuedAtChange = (e) => {
        setIssuedAt(e.target.value);
        setValidationErrors({});
        setErrorMessages([]);
        setSuccessMessage('');
    };
    const handleIsActiveChange = (e) => {
        setIsActive(e.target.value === 'true');
        setValidationErrors({});
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateForm = () => {
        const errors = {};
        const idNum = Number(workCardId);
        if (!workCardId.trim()) errors.work_card_id = 'ID карты обязателен';
        if (!cardNumber.trim()) errors.card_number = "Номер карты обязателен";
        if (!issuedAt.trim()) errors.issued_at = "Дата выдачи карты обязательна"
        else if (isNaN(idNum) || !Number.isInteger(idNum) || idNum <= 0) {
            errors.work_card_id = 'ID должен быть целым числом > 0';
        }
        if (cardNumber.trim() && cardNumber.length !== 16) {
            errors.card_number = 'Номер карты должен содержать ровно 16 цифр';
        }
        if (issuedAt) {
            const date = new Date(issuedAt);
            if (isNaN(date.getTime())) errors.issued_at = 'Некорректная дата';
            else if (date > new Date()) errors.issued_at = 'Дата не может быть в будущем';
        }
        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const updateData = {
            work_card_id: parseInt(workCardId, 10),
            card_number: cardNumber.trim(),
            issued_at: issuedAt,
            is_active: isActive.toString().toLowerCase(),
            employee_id: "None"
        };

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/${workCardId.trim()}`, {
                method: 'PATCH',
                body: JSON.stringify(updateData)
            });
            const responseData = await response.json().catch(() => null);
            if (!response.ok) {
                let messages = [];
                if (responseData && Array.isArray(responseData.messages)) messages = responseData.messages;
                else if (responseData && responseData.message) messages = [responseData.message];
                else messages = [`Ошибка сервера: ${response.status}`];
                setErrorMessages(messages);
            } else {
                if (responseData && Array.isArray(responseData.messages) && responseData.messages.length === 1)
                    setSuccessMessage(responseData.messages[0]);
                else
                    setSuccessMessage('Карта сотрудника успешно обновлена');
                setCardNumber('');
                setIssuedAt('');
                setIsActive(true);
            }
        } catch (err) {
            setErrorMessages([err.message || 'Ошибка соединения']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Обновление карты сотрудника</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>ID карты *</label>
                        <input type="text" value={workCardId} onChange={handleWorkCardIdChange}
                               placeholder="Целое > 0" style={styles.input} disabled={loading} />
                        {validationErrors.work_card_id && <div style={styles.validationError}>{validationErrors.work_card_id}</div>}
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Номер карты *</label>
                        <input type="text" value={cardNumber} onChange={handleCardNumberChange}
                               placeholder="16 цифр" maxLength="16" style={styles.input} disabled={loading} />
                        {validationErrors.card_number && <div style={styles.validationError}>{validationErrors.card_number}</div>}
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Дата выдачи *</label>
                        <input type="datetime-local" value={issuedAt} onChange={handleIssuedAtChange}
                               style={styles.input} disabled={loading} />
                        {validationErrors.issued_at && <div style={styles.validationError}>{validationErrors.issued_at}</div>}
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Сотрудник на работе *</label>
                        <select value={isActive} onChange={handleIsActiveChange} style={styles.select} disabled={loading}>
                            <option value="true">Да</option>
                            <option value="false">Нет</option>
                        </select>
                    </div>
                    <button type="submit" disabled={loading} style={loading ? styles.buttonDisabled : styles.button}>
                        {loading ? 'Обновление...' : 'Обновить карту'}
                    </button>
                </form>
                {errorMessages.length > 0 && (
                    <div style={styles.errorBlock}>
                        <strong>Ошибки:</strong>
                        <ul style={styles.errorList}>{errorMessages.map((m,i)=> <li key={i}>{m}</li>)}</ul>
                    </div>
                )}
                {successMessage && <div style={styles.successBlock}>✅ {successMessage}</div>}
            </div>
        </div>
    );
};

const styles = {
    container:
        { display: 'flex',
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
    select: {
        width: '100%',
        padding: '8px 12px',
        fontSize: 16,
        border: '1px solid #ccc',
        borderRadius: 4,
        backgroundColor: 'white'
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
    successBlock: {
        padding: 10,
        backgroundColor: '#d4edda',
        border: '1px solid #c3e6cb',
        borderRadius: 4,
        color: '#155724'
    }
};

export default UpdateWorkCardTab;