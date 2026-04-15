import React from 'react';
import './ResultViewer.css';

const ResultViewer = ({ data }) => {
    if (data === null || data === undefined) return null;

    if (Array.isArray(data)) {
        if (data.length === 0) return <div className="result-empty">No data available</div>;
        
        // If it's an array of objects, show as table
        if (typeof data[0] === 'object' && data[0] !== null) {
            const keys = Array.from(new Set(data.flatMap(Object.keys)));
            return (
                <div className="result-table-wrapper fade-in">
                    <table className="result-table">
                        <thead>
                            <tr>
                                {keys.map(key => <th key={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item, idx) => (
                                <tr key={idx}>
                                    {keys.map(key => (
                                        <td key={key}>
                                            {typeof item[key] === 'object' && item[key] !== null 
                                                ? JSON.stringify(item[key]) 
                                                : String(item[key] ?? '')}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            );
        } else {
             // array of simple values
             return <div className="result-array fade-in">{data.join(', ')}</div>;
        }
    }

    if (typeof data === 'object') {
        return (
            <div className="result-object fade-in">
                {Object.entries(data).map(([key, value]) => (
                    <div key={key} className="result-row">
                        <div className="result-key">{key.charAt(0).toUpperCase() + key.slice(1)}</div>
                        <div className="result-value">
                            {typeof value === 'object' && value !== null 
                                ? (Array.isArray(value) ? <ResultViewer data={value} /> : JSON.stringify(value))
                                : String(value ?? '')}
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    return <div className="result-simple fade-in">{String(data)}</div>;
};

export default ResultViewer;