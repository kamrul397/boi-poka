import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToDB } from "../../Utilities/addToDB";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BookDetails = () => {
  const { id } = useParams();
  const bookID = parseInt(id, 10);
  const data = useLoaderData();
  const singleBook = data.find((book) => book.bookId === bookID);
  console.log(singleBook);
  const handleAddToReadList = (id) => {
    console.log(id);
    addToDB(id);
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Toast container must be included once */}
      <ToastContainer
        position="top-center" // or "bottom-right", "top-left", etc.
        autoClose={3000} // closes automatically after 3s
        hideProgressBar={false} // show/hide progress bar
        newestOnTop={false}
        closeOnClick
        pauseOnHover
      />
      {singleBook ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "80%",
            maxWidth: "800px",
            backgroundColor: "#fff",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <img
            src={singleBook.image}
            alt={singleBook.title}
            style={{
              width: "100%",
              height: "60vh",
              objectFit: "cover",
              borderRadius: "10px",
            }}
          />
          <h1
            style={{
              margin: "20px 0 10px",
              fontSize: "2rem",
              textAlign: "center",
            }}
          >
            {singleBook.title}
          </h1>
          <p
            style={{ fontSize: "1.2rem", color: "#555", marginBottom: "10px" }}
          >
            by {singleBook.author}
          </p>
          <p
            style={{
              fontSize: "1rem",
              color: "#333",
              lineHeight: "1.6",
              textAlign: "justify",
            }}
          >
            {singleBook.description}
          </p>
          <div className="flex gap-4 mt-4">
            <button className="btn btn-secondary">Add to whitelist</button>
            <button
              className="btn btn-accent"
              onClick={() => handleAddToReadList(singleBook.bookId)}
            >
              Mark as read
            </button>
          </div>
        </div>
      ) : (
        <p style={{ fontSize: "1.5rem", color: "#333" }}>Book not found</p>
      )}
    </div>
  );
};

export default BookDetails;
