export default function ComparisionTable({ data }) {
    
    return (
        
        <table>
            <thead className="tableData">
                <tr>
                    {Object.keys(data[0]).map((heading, i) => (
                        <th key={i}>{heading}</th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {data.map((row, i) => (
                    <tr key={i}>
                        {Object.values(row).map((cell, j) => (
                            <td key={j}>{cell}</td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}