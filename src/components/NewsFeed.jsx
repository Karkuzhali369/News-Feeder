// src/components/NewsFeed.jsx
import React, { useState, useEffect } from "react";
import NewsCard from "./NewsCard";

// ✅ Currents API setup
const API_KEY = "wm3L2BvWwmnsLMoRAGJlIFvcxPBeMwjJ47xv8TJ_BtRQU5jK";
const BASE_URL = `https://api.currentsapi.services/v1/latest-news?apiKey=${API_KEY}`;

// --- Fetch helper with retries ---
const fetchDataWithRetry = async (url, maxRetries = 3) => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
      return response;
    } catch (error) {
      console.error(`Attempt ${attempt + 1} failed:`, error.message);
      if (attempt === maxRetries - 1)
        throw new Error("Failed to fetch data after multiple retries.");
      await new Promise((r) => setTimeout(r, Math.pow(2, attempt) * 1000)); // 1s, 2s, 4s delay
    }
  }
};

const NewsFeed = ({ user, onLogout }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await fetchDataWithRetry(BASE_URL);
        const data = await response.json();

        if (data.status === "ok" && Array.isArray(data.news)) {
          setArticles(data.news);
        } else {
          throw new Error("Unexpected API structure.");
        }
      } catch (err) {
        setError(`Failed to load news: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        {/* --- Header Section --- */}
        <header className="text-center mb-10 p-6 bg-white shadow-md rounded-2xl flex flex-col sm:flex-row items-center justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-indigo-700">
              📰 Global News Feed
            </h1>
            <p className="text-lg text-gray-500 mt-1">
              Live headlines fetched from Currents API
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <p className="text-sm text-gray-600 mb-2">
              Welcome, <span className="font-semibold">{user.name}</span>
            </p>
            <button
              onClick={onLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
            >
              Logout
            </button>
          </div>
        </header>

        {/* --- Loading Spinner --- */}
        {loading && (
          <div className="flex justify-center items-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-4 border-indigo-500 border-t-transparent mr-4"></div>
            <p className="text-indigo-600 text-xl font-medium">
              Loading headlines...
            </p>
          </div>
        )}

        {/* --- Error Message --- */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl mb-6">
            <strong className="font-bold">Error:</strong>
            <span className="ml-2">{error}</span>
          </div>
        )}

        {/* --- News Grid --- */}
        {!loading && !error && articles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {articles.map((article, index) => (
              <NewsCard key={article.id || index} article={article} />
            ))}
          </div>
        )}

        {/* --- Empty State --- */}
        {!loading && !error && articles.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl shadow-inner">
            <p className="text-2xl font-semibold text-gray-500">
              No news articles found.
            </p>
            <p className="text-gray-400 mt-2">
              The API returned an empty result.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;
