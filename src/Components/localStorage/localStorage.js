const getStoredBooks = ()=>{
    const storedReadBook = localStorage.getItem('read-book');
    if(storedReadBook){
        return JSON.parse(storedReadBook);
    } return [];
}

const saveReadBook = (id)=>{
    const storedReadBooks = getStoredBooks();
    const exists = storedReadBooks.find(bookId => bookId === id);
    if(!exists){
        storedReadBooks.push(id);
        localStorage.setItem('read-book', JSON.stringify(storedReadBooks))
    }
}

const getStoredWishlist = ()=>{
    const storedWishlist = localStorage.getItem('wishlist-book');
    if(storedWishlist){
        return JSON.parse(storedWishlist);
    }
    return [];
}

const saveWishlistBook = (id) =>{
    const storedWishlistBooks = getStoredWishlist();
    const exists = storedWishlistBooks.find(bookId=> bookId === id);
    if(!exists){
        storedWishlistBooks.push(id);
        localStorage.setItem('wishlist-book', JSON.stringify(storedWishlistBooks))
    }
}

export{getStoredBooks,saveReadBook,saveWishlistBook,getStoredWishlist}