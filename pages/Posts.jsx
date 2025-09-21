import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router"; // For navigation
import axios from "axios";

const Posts = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/posts`);
        setBlogs(response.data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading Articles...</p>;
  if (blogs.length === 0) return <p className="text-center mt-10">No Article found.</p>;

  return (
    <div className="max-w-11/12 min-w-sm mx-auto p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {blogs.map((blog) => (
          <div
            key={blog._id}
            className="border rounded-lg shadow-lg overflow-hidden bg-white flex flex-col"
          >
            {/* Blog Image */}
            {blog.imageUrl && (
              <img
                src={blog.imageUrl}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-4 flex flex-col flex-1">
              {/* Main Heading */}
              <h2 className="text-xl font-bold mb-2 line-clamp-2">{blog.title}</h2>

              {/* Main Text */}
              <p className="text-gray-700 mb-4 line-clamp-3">{blog.mainText}</p>

              {/* See More Button */}
              <button
                onClick={() => navigate(`/posts/${blog._id}`)}
                className="mt-auto bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                See More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Posts;
