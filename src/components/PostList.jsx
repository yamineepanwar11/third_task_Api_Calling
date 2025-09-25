import React, { useEffect, useState } from "react";

const PostList = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/posts");
                if (!res.ok) throw new Error("Failed to fetch posts");
                const data = await res.json();
                setPosts(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);


    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
    );


    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-blue-600"></div>
                <p className="ml-3 text-blue-600 font-medium">Loading posts...</p>
            </div>
        );
    }


    if (error) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <p className="text-lg font-semibold text-red-600">❌ {error}</p>
            </div>
        );
    }

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search posts by title..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                        <div
                            key={post.id}
                            className="p-5 bg-white border border-gray-200 rounded-xl shadow-md 
                         hover:shadow-lg hover:scale-[1.02] transition-transform duration-300"
                        >
                            <h2 className="text-lg font-semibold text-gray-800 mb-2 capitalize">
                                {post.title}
                            </h2>
                            <p className="text-gray-600 text-sm">{post.body}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-500 col-span-full text-center text-lg font-medium">
                         No posts found
                    </p>
                )}
            </div>
        </div>
    );
};

export default PostList;
