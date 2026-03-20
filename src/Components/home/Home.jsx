import { NavLink } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import { useEffect, useState } from "react";
import Book from "../book/Book";

const Home = () => {
    const [books,setBooks] = useState([]);

    useEffect(()=>{
        fetch('books.json')
        .then(res=> res.json())
        .then(data => setBooks(data))
    },[])

    return (
        <div>
            <div className=" bg-[#1313130D] rounded-2xl mt-[48px]">
                <div className="hero-content flex-col lg:justify-between mx-[120px] lg:flex-row-reverse">
                    <img
                    src="https://images-na.ssl-images-amazon.com/images/I/71aFt4+OTOL.jpg"
                    className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                    <h1 className="text-6xl font-bold">Books to freshen up <br /> your bookshelf</h1>
                    <NavLink to={'/listedBook'}>
                        <button className="btn bg-[#23BE0A] mt-[48px] rounded-2xl text-white px-[21px] py-[28px] text-[20px] font-bold">View The List</button>
                    </NavLink>
                    </div>
                </div>
            </div>
            <h1 className="text-center mt-[70px] text-[40px] font-bold">Books</h1>
            <div className="grid grid-cols-3 gap-6 mt-10 ">
                {
                books.map(book => <Book book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Home;