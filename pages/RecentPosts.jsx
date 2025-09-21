import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import axios from "axios";

const RecentPosts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await axios.get(
                    `${import.meta.env.VITE_BASE_URL}/recentposts`
                );
                setPosts(response.data);
            } catch (err) {
                console.error("Error fetching posts:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading)
        return <p className="text-center mt-20 text-gray-500 text-lg">Loading posts...</p>;

    return (
        <div className="max-w-11/12 min-w-sm mx-auto py-8">
            <h2 className="text-4xl font-bold mb-8 text-gray-900">Recent Posts</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {posts.map((post) => (
                    <div
                        key={post._id}
                        className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
                    >
                        {/* Image */}
                        {post.imageUrl && (
                            <img
                                src={post.imageUrl}
                                alt={post.title}
                                className="w-full h-48 object-cover"
                            />
                        )}

                        <div className="p-6">
                            {/* Title */}
                            <h3 className="text-2xl font-semibold mb-3 text-gray-900">
                                {post.title}
                            </h3>

                            {/* Excerpt */}
                            <p className="text-gray-700 mb-4">
                                {post.mainText.length > 100
                                    ? post.mainText.substring(0, 100) + "..."
                                    : post.mainText}
                            </p>

                            {/* See More Link */}
                            <div className="flex justify-end">
                                <Link
                                    to={`/posts/${post._id}`}
                                    className="text-blue-600 font-medium hover:underline"
                                >
                                    See More
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecentPosts;
