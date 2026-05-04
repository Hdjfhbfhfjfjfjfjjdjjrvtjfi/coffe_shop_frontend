import React, {useEffect, useState} from 'react';
import config from "../config.json"

const GetProductsPopularityTab = () => {
    const [popularity, setPopularity] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);

    const API_BASE_URL = `${config.api_base_url}/product/popularity`;

    const fetchPopularity = async () => {
        setLoading(true);
        setErrorMessages([]);
        setPopularity([]);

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
                if (responseData && responseData.products_popularity && Array.isArray(responseData.products_popularity)) {
                    setPopularity(responseData.products_popularity);
                } else {
                    setPopularity([]);
                }
            }
        } catch (err) {
            console.error('Ошибка запроса:', err);
            setErrorMessages([err.message || 'Не удалось получить популярность товаров']);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPopularity();
    }, [])

    const tableFields = [
        { key: 'product_id', label: 'ID товара' },
        { key: 'share_of_total_sales', label: 'Доля от общих продаж' }
    ];

    const formatCellValue = (key, value) => {
        if (key === 'share_of_total_sales') {
            return value !== undefined ? `${(value * 100).toFixed(2)}%` : '—';
        }
        return value ?? '—';
    };

    return (
        <div style={styles.container}>
            <div style={styles.headerSection}>
                <h2>Данные о популярности товаров</h2>
                <div style={styles.buttonContainer}>
                    <button
                        onClick={fetchPopularity}
                        disabled={loading}
                        style={loading ? styles.buttonDisabled : styles.button}
                    >
                        {loading ? 'Загрузка...' : 'Загрузить данные о популярности товаров'}
                    </button>
                </div>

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

                {popularity.length > 0 && (
                    <div style={styles.tableWrapper}>
                        <h3 style={styles.tableTitle}>Распределение продаж</h3>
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
                                {popularity.map(item => (
                                    <tr key={item.product_id}>
                                        {tableFields.map(field => (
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

                {!loading && popularity.length === 0 && errorMessages.length === 0 && (
                    <div style={styles.infoBlock}>Нажмите кнопку для загрузки данных о популярности</div>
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
        maxWidth: '800px',
        margin: '0 auto',
        width: '100%',
    },
    buttonContainer: {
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
    infoBlock: {
        padding: '10px',
        color: '#999',
        textAlign: 'center',
    },
    tableWrapper: {
        marginTop: '20px',
    },
    tableTitle: {
        marginTop: 0,
        marginBottom: 10,
    },
    tableContainer: {
        border: '1px solid #e0e0e0',
        borderRadius: 4,
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
        minWidth: 400,
    },
    tableHeader: {
        backgroundColor: '#f2f2f2',
        padding: 12,
        textAlign: 'left',
        borderBottom: '2px solid #ddd',
        fontWeight: 'bold',
    },
    tableCell: {
        padding: '10px 12px',
        borderBottom: '1px solid #eee',
    },
};

export default GetProductsPopularityTab;