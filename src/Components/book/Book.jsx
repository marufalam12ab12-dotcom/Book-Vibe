import { Link } from "react-router-dom";
import ListedBooks from "../listedBook/ListedBooks";
import { RiPagesLine } from "react-icons/ri";
import { FcRating } from "react-icons/fc";



const Book = ({book}) => {
    const {bookId,image,bookName,author,totalPages,rating,category,publisher} = book;
    return (
        <Link to={`book/${bookId}`}>
            <div className="hover:bg-gray-200 rounded-2xl">
                <div className="border rounded-2xl mb-20" >
                    <div className="m-6">
                        <img className="bg-[#F3F3F3] px-[112px] py-[32px] rounded-2xl" src={image} alt="" />
                        <div className="">
                            <div className="flex gap-9 text-[#23BE0A] mt-6">
                                <h4 className="bg-[#23BE0A0D] p-2 rounded-2xl flex items-center gap-1" ><span><RiPagesLine /></span> <span>{totalPages}</span></h4>
                                <h4 className="bg-[#23BE0A0D] p-2 rounded-2xl">{category}</h4>
                            </div>
                            <h1 className="text-[24px] font-bold">{bookName}</h1>
                            <h3>By:{author}</h3>
                            <p className="border-b border-dotted mt-5"></p>
                            <div className="flex justify-between mt-5">
                                <h5>{publisher}</h5>
                                <h5 className="flex items-center gap-1"><span><FcRating /></span><span>{rating}</span></h5>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Book;

