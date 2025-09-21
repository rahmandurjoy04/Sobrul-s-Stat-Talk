import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";

const SinglePost = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BASE_URL}/posts/${id}`
        );
        setBlog(response.data);
      } catch (err) {
        console.error("Error fetching blog:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading)
    return <p className="text-center mt-20 text-gray-500 text-lg">Loading...</p>;
  if (!blog)
    return <p className="text-center mt-20 text-red-500 text-lg">Blog not found.</p>;

  return (
    <div className="max-w-4xl min-w-sm mx-auto p-10 bg-white rounded-3xl shadow-xl my-8">
      {/* Header Image */}
      {blog.imageUrl && (
        <img
          src={blog.imageUrl}
          alt={blog.title}
          className="w-full h-96 object-cover rounded-2xl mb-8"
        />
      )}

      {/* Main Title */}
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
        {blog.title}
      </h1>

      {/* Metadata */}
      <div className="flex items-center text-sm text-gray-500 mb-8">
        <span>Published: {new Date(blog.createdAt).toLocaleDateString()}</span>
        {blog.author && <span className="ml-6">By: {blog.author}</span>}
      </div>

      {/* Main Content */}
      <div className="text-lg text-gray-800 leading-relaxed">
        <p className="mb-6">{blog.mainText}</p>

        {/* Sections */}
        {blog.sections && blog.sections.length > 0 && (
          <div className="space-y-12">
            {blog.sections.map((section, index) => (
              <div key={index}>
                <h2 className="text-3xl font-semibold text-gray-900 mb-3">
                  {section.subheading}
                </h2>
                <p>{section.content}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-16 border-t pt-6 text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Sobrul's Stat Talk. All rights reserved.</p>
      </div>
    </div>
  );
};

export default SinglePost;
