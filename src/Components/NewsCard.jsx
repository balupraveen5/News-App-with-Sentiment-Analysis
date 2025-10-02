import React, { useState, useEffect } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const NewsCard = ({ article }) => {
  const [sentiment, setSentiment] = useState("Analyzing...");

  useEffect(() => {
    const analyzeSentiment = async () => {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `Classify the sentiment of this news headline and description as Positive, Negative, or Neutral:
        ${article.title} - ${article.description}`;

        const result = await model.generateContent(prompt);
        setSentiment(result.response.text().trim());
      } catch (err) {
        console.error("Sentiment analysis failed: ", err);
        setSentiment("Unknown");
      }
    };

    analyzeSentiment();
  }, [article]);

  return (
    <div className="flex flex-col h-full border rounded-xl shadow-md overflow-hidden bg-white hover:shadow-xl transition">
      {/* Image */}
      {article.urlToImage ? (
        <img
          src={article.urlToImage}
          alt="news"
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
          No Image Available
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {/* Title */}
        <h2 className="font-semibold text-lg line-clamp-2">{article.title}</h2>

        {/* Description */}
        <p className="text-sm text-gray-600 mt-2 flex-1 line-clamp-3">
          {article.description || "No description available."}
        </p>

        {/* Sentiment Badge */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-gray-500">Gemini AI Analysis:</span>
          <span
            className={`px-2 py-1 rounded-md text-xs font-medium
              ${
                sentiment.includes("Positive")
                  ? "bg-green-100 text-green-700"
                  : sentiment.includes("Negative")
                  ? "bg-red-100 text-red-700"
                  : "bg-gray-100 text-gray-700"
              }`}
          >
            {sentiment}
          </span>
        </div>

        {/* Link */}
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 text-blue-600 font-medium hover:underline self-start"
        >
          Read More →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
