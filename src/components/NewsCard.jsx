// src/components/NewsCard.jsx
import React from "react";

const NewsCard = ({ article }) => {
  const defaultImage = "https://placehold.co/600x400/1E3A8A/ffffff?text=News+Image";
  const { title, description, url, author, image, published } = article;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
    >
      <img
        src={image || defaultImage}
        alt={title}
        className="w-full h-48 object-cover object-center"
        onError={(e) => {
          e.target.src = defaultImage;
        }}
      />
      <div className="p-5 flex flex-col justify-between h-full">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
            {title}
          </h2>
          <p className="text-gray-600 text-sm mb-4 line-clamp-3">
            {description}
          </p>
        </div>
        <div className="pt-2 border-t border-gray-100 mt-auto">
          <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">
            {author || "Unknown Author"}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            {published ? new Date(published).toLocaleDateString() : "Date N/A"}
          </p>
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
