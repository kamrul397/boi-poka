import React from "react";

const Book = ({ singleBook }) => {
  const { bookName, author, image } = singleBook;
  return (
    <div className="card bg-base-100 shadow-sm border p-6 h-96">
      <figure className="p-10 bg-gray-100 w-4/5 mx-auto rounded-2xl">
        <img src={image} className="h-[180px] object-cover" alt="Book Cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          Card Title
          <div className="badge badge-secondary">NEW</div>
        </h2>
        <p>
          A card component has a figure, a body part, and inside body there are
          title and actions parts
        </p>
        <div className="card-actions justify-end">
          <div className="badge badge-outline">Fashion</div>
          <div className="badge badge-outline">Products</div>
        </div>
      </div>
    </div>
  );
};

export default Book;
