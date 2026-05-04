import React, { useState } from 'react';
import config from "../config.json"

const DeleteWorkCardTab = () => {
    const [workCardId, setWorkCardId] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationError, setValidationError] = useState('');

    const API_BASE_URL = `${config.api_base_url}/work-card`;

    const handleIdChange = (e) => {
        setWorkCardId(e.target.value);
        setValidationError('');
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateId = () => {
        const numId = Number(workCardId);
        if (!workCardId.trim()) {
            setValidationError('ID карты обязателен');
            return false;
        }
        if (isNaN(numId) || !Number.isInteger(numId) || numId <= 0) {
            setValidationError('ID должен быть целым числом больше 0');
            return false;
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateId()) return;

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/${workCardId.trim()}`, {
                method: 'DELETE',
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
                let msg = 'Карта успешно удалена';
                if (responseData && Array.isArray(responseData.messages) && responseData.messages.length > 0) {
                    msg = responseData.messages[0];
                } else if (responseData && responseData.message) {
                    msg = responseData.message;
                }
                setSuccessMessage(msg);
                setWorkCardId('');
            }
        } catch (err) {
            setErrorMessages([err.message || 'Не удалось удалить карту сотрудника']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Удаление карты сотрудника</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>ID карты *</label>
                        <input
                            type="text"
                            value={workCardId}
                            onChange={handleIdChange}
                            placeholder="Введите ID > 0"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationError && <div style={styles.validationError}>{validationError}</div>}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Удаление...' : 'Удалить карту'}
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
                {successMessage && <div style={styles.successBlock}>✅ {successMessage}</div>}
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
        backgroundColor: '#dc3545',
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

export default DeleteWorkCardTab;