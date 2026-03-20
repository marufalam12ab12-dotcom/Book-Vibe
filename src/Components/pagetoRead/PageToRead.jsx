import { useLoaderData } from "react-router-dom";

import { Line, LineChart,XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const PageToRead = () => {
    const books = useLoaderData();
    const chartData = books.map(book => ({
        name: book.bookName,
        pages: book.totalPages
    }));

    return (
        <div>
            <h1>Page to Read</h1>
            <LineChart width={1500} height={600} data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="pages" stroke="#8884d8" />
            </LineChart>
            
        </div>
    );
};

export default PageToRead;