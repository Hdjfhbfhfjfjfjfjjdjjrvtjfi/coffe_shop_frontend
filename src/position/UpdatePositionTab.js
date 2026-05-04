import React, { useState } from 'react';
import config from "../config.json"

const UpdatePositionTab = () => {
    const [positionId, setPositionId] = useState('');
    const [title, setTitle] = useState('');
    const [salary, setSalary] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/position`;

    const handlePositionIdChange = (e) => {
        setPositionId(e.target.value);
        setValidationErrors(prev => ({ ...prev, position_id: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleTitleChange = (e) => {
        setTitle(e.target.value);
        setValidationErrors(prev => ({ ...prev, title: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleSalaryChange = (e) => {
        setSalary(e.target.value);
        setValidationErrors(prev => ({ ...prev, salary: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateForm = () => {
        const errors = {};

        const idNum = Number(positionId);
        if (!positionId.trim()) {
            errors.position_id = 'ID должности обязателен';
        } else if (isNaN(idNum) || !Number.isInteger(idNum) || idNum <= 0) {
            errors.position_id = 'ID должности должен быть целым числом больше 0';
        }

        if (!title.trim()) {
            errors.title = 'Название должности обязательно';
        } else if (title.length > 255) {
            errors.title = 'Название должности не должно превышать 255 символов';
        }

        if (!salary.trim()) {
            errors.salary = 'Зарплата обязательна';
        } else {
            const salaryNum = parseFloat(salary);
            if (isNaN(salaryNum)) {
                errors.salary = 'Зарплата должна быть числом';
            } else if (salaryNum < 0) {
                errors.salary = 'Зарплата не может быть отрицательной';
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const positionData = {
            position_id: parseInt(positionId, 10),
            title: title.trim(),
            salary: parseFloat(salary)
        };

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/${positionId.trim()}`, {
                method: 'PATCH',
                body: JSON.stringify(positionData)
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
                if (responseData && Array.isArray(responseData.messages) && responseData.messages.length > 0)
                    setSuccessMessage(responseData.messages[0]);
                else
                    setSuccessMessage(`Должность успешно обновлена!`);
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось обновить должность']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Обновление должности</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="positionId" style={styles.label}>
                            ID должности *
                        </label>
                        <input
                            type="text"
                            id="positionId"
                            value={positionId}
                            onChange={handlePositionIdChange}
                            placeholder="Введите ID должности (целое число > 0)"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.position_id && (
                            <div style={styles.validationError}>{validationErrors.position_id}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="title" style={styles.label}>
                            Название должности *
                        </label>
                        <input
                            type="text"
                            id="title"
                            value={title}
                            onChange={handleTitleChange}
                            placeholder="Введите название должности"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.title && (
                            <div style={styles.validationError}>{validationErrors.title}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="salary" style={styles.label}>
                            Зарплата *
                        </label>
                        <input
                            type="number"
                            id="salary"
                            value={salary}
                            onChange={handleSalaryChange}
                            placeholder="Введите зарплату (число)"
                            step="0.01"
                            min="0"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.salary && (
                            <div style={styles.validationError}>{validationErrors.salary}</div>
                        )}
                        <div style={styles.hint}>Неотрицательное число, например 50000.00</div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Обновление...' : 'Обновить должность'}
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

export default UpdatePositionTab;