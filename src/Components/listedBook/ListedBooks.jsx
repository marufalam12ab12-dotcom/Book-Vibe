import { useLoaderData } from "react-router-dom";
import { getStoredBooks,getStoredWishlist } from "../localStorage/localStorage";
import { useState } from "react";
import { CiLocationOn } from "react-icons/ci";
import { IoIosMan } from "react-icons/io";
import { RiPagesLine } from "react-icons/ri";



const ListedBooks = () => {
    const [read,setRead] = useState('hidden')
    const [wishlist,setWishlist] = useState('hidden')

    const books = useLoaderData();
    const storedBookId = getStoredBooks();
    const storedWishlistId = getStoredWishlist();

    const readBooks = books.filter(book => 
        storedBookId.includes(book.bookId)
    );
    const wishlistBooks = books.filter(book =>
        storedWishlistId.includes(book.bookId)
    )

    const handelReadBook =()=>{
        if(read){
            setRead('');
            setWishlist('hidden')
        }
        
    }

    const handelWishlistBook =()=>{
        if(wishlist){
            setRead('hidden')
            setWishlist('')
        }
    }
    return (
        <div>
            <div className="text-center">
                <h1 className="bg-gray-100 py-6 rounded-2xl text-4xl font-bold" >Books</h1>
                <button className="btn bg-[#23BE0A] text-white mt-6 p-5">Sort-by</button>
            </div>
            <div className="flex  gap-9 ">
                <button className="btn" onClick={handelReadBook}>Read Books</button>
                <button className="btn" onClick={handelWishlistBook}>Wishlist Books</button>
            </div>

            <div className="flex gap-[150px] mt-[32px]">
                <div className={read}>
                    {
                        readBooks.map(book=>(<div className="flex mb-6 border pr-[200px]">
                            <div className="py-[28px] px-[56px] bg-[#1313130D] rounded-2xl m-6">
                                <img className="w-[130px]" src={book.image} alt="" />
                            </div>
                            <div className="ml-6">
                                <h1 className="text-[24px] font-bold">{book.bookName}</h1>
                                <h3 className="mt-4 mb-4 text-[16px] font-medium">By: {book.author}</h3>
                                <div className="flex gap-3 tex-[16px] font-medium">
                                    <div className="text-[#23BE0A] flex gap-3">
                                        <h5 className="bg-[#23BE0A0D] px-4 py-1 rounded-3xl">#{book.tags[0]}</h5>
                                        <h5 className="bg-[#23BE0A0D] px-4 py-1 rounded-3xl">#{book.tags[1]}</h5>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <CiLocationOn />
                                        <p className="">Year of Publishing{book.yearOfPublishing}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4  items-center mt-4">
                                    <div className="flex gap-1  items-center">
                                        <IoIosMan />
                                        <h4>Publisher: {book.publisher}</h4>
                                    </div>
                                    <div>
                                        <h4 className="bg-[#23BE0A0D] p-2 rounded-2xl flex items-center gap-1" ><span><RiPagesLine /></span> <span>{book.totalPages}</span></h4>
                                    </div>
                                </div>
                                <p className="border-b border-dotted"></p>
                                <div className="flex gap-3 mt-4">
                                    <h4 className="px-5 py-[11px] rounded-2xl bg-[#328EFF26] text-[#328EFF]">Category: {book.category}</h4>
                                    <h4 className="px-5 py-[11px] bg-[#FFAC3326] text-[#FFAC33] rounded-2xl">Rating: {book.rating}</h4>
                                    <button className="px-5 py-[11px] text-white rounded-2xl bg-[#23BE0A]">View Details</button>
                                </div>
                            </div>
                        </div>))
                    }
                </div>
                
                <br />
                <div className={wishlist}>
                    {
                        wishlistBooks.map(book=>(<div>
                            <h1>{book.bookName}</h1>
                        </div>))
                    }
                </div>
            </div>
        </div>
    );
};

export default ListedBooks;