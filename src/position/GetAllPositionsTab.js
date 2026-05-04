import React, { useState, useEffect } from 'react';
import config from "../config.json"

const GetAllPositionsTab = () => {
    const [positions, setPositions] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);

    const API_BASE_URL = `${config.api_base_url}/position/all`;

    const fetchPositions = async () => {
        setLoading(true);
        setErrorMessages([]);
        try {
            const response = await fetch(API_BASE_URL, {
                method: 'GET'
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
                let positionsList = [];
                if (responseData && Array.isArray(responseData.positions)) {
                    positionsList = responseData.positions;
                } else if (Array.isArray(responseData)) {
                    positionsList = responseData;
                } else {
                    throw new Error('Неожиданный формат данных');
                }
                setPositions(positionsList);
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось загрузить список должностей']);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPositions();
    }, []);

    const formatSalary = (value) => {
        if (value === undefined || value === null) return '—';
        return value.toFixed(2);
    };

    const tableFields = [
        { key: 'position_id', label: 'ID должности' },
        { key: 'title', label: 'Название' },
        { key: 'salary', label: 'Зарплата' }
    ];

    const formatCellValue = (key, value) => {
        if (key === 'salary') return formatSalary(value);
        return value ?? '—';
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Список должностей</h2>
                <button
                    onClick={fetchPositions}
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

            {loading && positions.length === 0 && <div style={styles.loading}>Загрузка...</div>}
            {!loading && positions.length === 0 && !errorMessages.length && (
                <div style={styles.noData}>Нет данных о должностях</div>
            )}

            {positions.length > 0 && (
                <div style={styles.tableWrapper}>
                    <h3 style={styles.tableTitle}>Должности</h3>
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
                            {positions.map((item, idx) => (
                                <tr key={idx} style={styles.tableRow}>
                                    {tableFields.map((field) => (
                                        <td key={field.key} style={styles.tableCell}>
                                            {formatCellValue(field.key, item[field.key])}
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
        marginBottom: '20px',
    },
    buttonDisabled: {
        backgroundColor: '#6c757d',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        fontSize: '16px',
        borderRadius: '4px',
        cursor: 'not-allowed',
        marginBottom: '20px',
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
        minWidth: '400px',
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

export default GetAllPositionsTab;