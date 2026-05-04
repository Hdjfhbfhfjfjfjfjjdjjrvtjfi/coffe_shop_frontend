import React, { useState } from 'react';
import config from "../config.json"

const UpdateEmployeeTab = () => {
    const [employeeId, setEmployeeId] = useState('');
    const [fullname, setFullname] = useState('');
    const [positionId, setPositionId] = useState('');
    const [workCardId, setWorkCardId] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    const [successMessage, setSuccessMessage] = useState('');
    const [validationErrors, setValidationErrors] = useState({});

    const API_BASE_URL = `${config.api_base_url}/employee`;

    const handleEmployeeIdChange = (e) => {
        setEmployeeId(e.target.value);
        setValidationErrors(prev => ({ ...prev, employeeId: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleFullnameChange = (e) => {
        setFullname(e.target.value);
        setValidationErrors(prev => ({ ...prev, fullname: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handlePositionIdChange = (e) => {
        setPositionId(e.target.value);
        setValidationErrors(prev => ({ ...prev, positionId: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const handleWorkCardIdChange = (e) => {
        setWorkCardId(e.target.value);
        setValidationErrors(prev => ({ ...prev, workCardId: '' }));
        setErrorMessages([]);
        setSuccessMessage('');
    };

    const validateForm = () => {
        const errors = {};

        if (!employeeId.trim()) {
            errors.employeeId = 'ID сотрудника обязателен';
        } else {
            const eid = Number(employeeId.trim());
            if (isNaN(eid) || !Number.isInteger(eid) || employeeId.trim() !== String(eid)) {
                errors.employeeId = 'ID сотрудника должен быть целым положительным числом';
            } else if (eid < 1) {
                errors.employeeId = 'ID сотрудника должен быть больше 0';
            }
        }

        if (!fullname.trim()) {
            errors.fullname = 'ФИО обязательно';
        } else if (fullname.length > 255) {
            errors.fullname = 'ФИО не должно превышать 255 символов';
        }

        if (!positionId.trim()) {
            errors.positionId = 'ID должности обязателен';
        } else {
            const pid = Number(positionId.trim());
            if (isNaN(pid) || !Number.isInteger(pid) || positionId.trim() !== String(pid)) {
                errors.positionId = 'ID должности должен быть целым положительным числом';
            } else if (pid < 1) {
                errors.positionId = 'ID должности должен быть больше 0';
            }
        }

        if (!workCardId.trim()) {
            errors.workCardId = 'ID рабочей карты обязателен';
        } else {
            const wcid = Number(workCardId.trim());
            if (isNaN(wcid) || !Number.isInteger(wcid) || workCardId.trim() !== String(wcid)) {
                errors.workCardId = 'ID рабочей карты должен быть целым положительным числом';
            } else if (wcid < 1) {
                errors.workCardId = 'ID рабочей карты должен быть больше 0';
            }
        }

        setValidationErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const employeeData = {
            employee_id: "None",
            fullname: fullname.trim(),
            position_id: Number(positionId.trim()),
            work_card_id: Number(workCardId.trim())
        };

        setLoading(true);
        setErrorMessages([]);
        setSuccessMessage('');

        try {
            const response = await fetch(`${API_BASE_URL}/${employeeId.trim()}`, {
                method: 'PATCH',
                body: JSON.stringify(employeeData)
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
                let msg = 'Сотрудник успешно обновлён';
                if (responseData && responseData.messages && responseData.messages.length > 0) {
                    msg = responseData.messages[0];
                }
                setSuccessMessage(msg);
                setEmployeeId('');
                setFullname('');
                setPositionId('');
                setWorkCardId('');
                setValidationErrors({});
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось обновить сотрудника']);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Обновление сотрудника</h2>
                <form onSubmit={handleSubmit} style={styles.form}>
                    <div style={styles.formGroup}>
                        <label htmlFor="employeeId" style={styles.label}>ID сотрудника *</label>
                        <input
                            type="text"
                            id="employeeId"
                            value={employeeId}
                            onChange={handleEmployeeIdChange}
                            placeholder="Введите ID сотрудника"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.employeeId && (
                            <div style={styles.validationError}>{validationErrors.employeeId}</div>
                        )}
                        <div style={styles.hint}>Целое положительное число</div>
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="fullname" style={styles.label}>ФИО *</label>
                        <input
                            type="text"
                            id="fullname"
                            value={fullname}
                            onChange={handleFullnameChange}
                            placeholder="Введите ФИО"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.fullname && (
                            <div style={styles.validationError}>{validationErrors.fullname}</div>
                        )}
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="positionId" style={styles.label}>ID должности *</label>
                        <input
                            type="text"
                            id="positionId"
                            value={positionId}
                            onChange={handlePositionIdChange}
                            placeholder="Введите ID должности"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.positionId && (
                            <div style={styles.validationError}>{validationErrors.positionId}</div>
                        )}
                        <div style={styles.hint}>Целое положительное число</div>
                    </div>

                    <div style={styles.formGroup}>
                        <label htmlFor="workCardId" style={styles.label}>ID карты сотрудника *</label>
                        <input
                            type="text"
                            id="workCardId"
                            value={workCardId}
                            onChange={handleWorkCardIdChange}
                            placeholder="Введите ID карты сотрудника"
                            style={styles.input}
                            disabled={loading}
                        />
                        {validationErrors.workCardId && (
                            <div style={styles.validationError}>{validationErrors.workCardId}</div>
                        )}
                        <div style={styles.hint}>Целое положительное число</div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Обновление...' : 'Обновить сотрудника'}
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

export default UpdateEmployeeTab;