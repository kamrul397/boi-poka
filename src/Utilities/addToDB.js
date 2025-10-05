import { toast } from "react-toastify";

const getStoredBooks = () => {
  const storedBooksStr = localStorage.getItem("readlist");
  return storedBooksStr ? JSON.parse(storedBooksStr) : [];
};

const addToDB = (id) => {
  const storedBooks = getStoredBooks();
  const isBookAlreadyAdded = storedBooks.includes(id);

  if (!isBookAlreadyAdded) {
    storedBooks.push(id);
    localStorage.setItem("readlist", JSON.stringify(storedBooks));
    toast.success("Book added successfully!");
  } else {
    toast.info("This book is already in your list!");
  }
};

export { addToDB, getStoredBooks };
