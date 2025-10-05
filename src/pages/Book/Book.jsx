import React from "react";
import { FaStar } from "react-icons/fa";
import { TbCategoryFilled } from "react-icons/tb";
import { Link } from "react-router-dom";
const Book = ({ singleBook }) => {
  const {
    bookName,
    author,
    image,
    rating,
    category,
    review,
    tags,
    yearOfPublishing,
    bookId,
  } = singleBook;
  return (
    <Link to={`/BookDetails/${bookId}`}>
      <div className="card bg-base-100 shadow-sm border p-6 h-full">
        <figure className="p-10 bg-gray-100 w-4/5 mx-auto rounded-2xl">
          <img
            src={image}
            className="h-[180px] object-cover"
            alt="Book Cover"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {bookName} by {author}
            <div className="badge badge-secondary">{yearOfPublishing}</div>
          </h2>
          <div className="flex flex-wrap my-2 justify-around text-sm">
            {tags.map((tag, idx) => (
              <div key={idx} className="badge badge-outline mr-1">
                {tag}
              </div>
            ))}
          </div>
          <p>{review.length > 100 ? review.slice(0, 100) + "..." : review}</p>
          <div className="border-t-1 my-2 border-dotted"></div>
          <div className="card-actions justify-end">
            <div className="badge badge-outline">
              <TbCategoryFilled></TbCategoryFilled>
              {category}
            </div>
            <div className="badge badge-outline">
              <FaStar />

              {rating}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
