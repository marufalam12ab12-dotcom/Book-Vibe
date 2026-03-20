import { useLoaderData, useParams } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import { saveReadBook, saveWishlistBook } from "../localStorage/localStorage";


const BookDetails = () => {
    const books = useLoaderData();
    const { id } = useParams();
    const parsId = parseInt(id);
    const book = books.find(book => book.bookId == parsId);
    if (!book) {
        return <h2>Book not found</h2>;
    }
    const {image,bookName,author,totalPages,rating,category,publisher,review,tags,yearOfPublishing} = book;

    const handelReadBook = ()=>{
        saveReadBook(parsId)
        toast('Read add')
    }
    const handelWishlistBook = ()=>{
        saveWishlistBook(parsId)
        toast('Wishlist add')
    }
    return (
        
        <div className="flex gap-12 h-[712px]">
            <div className="w-1/2  bg-[#1313130D] rounded-2xl ">
                <img className="h-[564px] m-auto mt-[74px]" src={image} alt="" />
            </div>
            <div className="w-1/2">
                <h1 className="text-[40px] font-bold">{bookName}</h1>
                <h3 className="text-[20px] font-medium">By:{author}</h3>
                <p className="border-b mt-6 border-dotted text-[#13131326]"></p>
                <p className="mt-4 text-[20px] font-medium">{category}</p>

                <p className="border-b mt-4 border-dotted text-[#13131326]"></p>
                <p className="">{review}</p>

                <div className="flex gap-4 items-center mt-6">
                    <div>
                        <h5 className="text-[16px] font-bold">Tag</h5>
                    </div>
                    <div className="flex text-[#23BE0A] gap-3 tex-[16px] font-medium">
                        <h5 className="bg-[#23BE0A0D] px-4 py-1 rounded-3xl">#{tags[0]}</h5>
                        <h5 className="bg-[#23BE0A0D] px-4 py-1 rounded-3xl">#{tags[1]}</h5>
                    </div>
                </div>

                <p className="border-b mt-4 border-dotted text-[#13131326]"></p>
                <div className="text-[16px] mt-6">
                    <h3 className="mb-3"><span className="text-[#131313B3] mr-[65px]">Number Of Pages :</span> <span className="font-bold">{totalPages}</span></h3>
                    <h3 className="mb-3" ><span className="text-[#131313B3] mr-[125px]">Publisher :</span> <span className="font-bold">{publisher}</span></h3>
                    <h3 className="mb-3"><span className="text-[#131313B3] mr-[59px]">Year Of Publishing :</span> <span className="font-bold">{yearOfPublishing}</span></h3>
                    <h3 className="mb-3"><span className="text-[#131313B3] mr-[149px]">Rating : </span><span className="font-bold">{rating}</span></h3>
                </div>

                <div className="flex gap-10 mt-8 text-[18px] font-semibold">
                    <button className="border border-[#1313134D] rounded-2xl px-[28px] py-[18px]" onClick={handelReadBook}>Read</button>
                    <ToastContainer />

                    <button className="bg-[#50B1C9] px-[28px] py-[18px] rounded-2xl text-white" onClick={handelWishlistBook}>Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;