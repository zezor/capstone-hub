import React, { useState, useEffect } from "react";
import { getTopHeadlines } from "../../services/newsAPI";

export default function NewsReader() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      const data = await getTopHeadlines("us", "general");
      setArticles(data);
      setLoading(false);
    };
    fetchNews();
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">News Reader</h1>

      {loading && <p>Loading news...</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {articles.map((article, idx) => (
          <div key={idx} className="bg-white p-3 rounded shadow">
            {article.urlToImage && (
              <img src={article.urlToImage} alt={article.title} className="w-full h-48 object-cover rounded mb-2" />
            )}
            <h2 className="font-bold">{article.title}</h2>
            <p className="text-gray-600 text-sm">{article.source.name}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline mt-1 block">
              Read more
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
