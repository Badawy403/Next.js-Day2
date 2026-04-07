import Link from "next/link";

const HomePage = ({ post }) => {
    console.log(post.posts);
    return (
        <>
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-4">Posts</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {post.posts.map((item) => (
                        <div key={item.id} className="bg-white rounded-lg shadow-md p-4">
                            <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
                            <p className="text-gray-600 mb-4">{item.body.slice(0, 100)}</p>
                            <div className="flex items-center justify-between">
                                {item.tags.map((tag, index) => (
                                    <span key={index} className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div>
                                <Link href={`/blog/${item.id}`} className="text-blue-600 mt-4 inline-block bg-blue-100 px-3 py-1 rounded">
                                    Read More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default HomePage;
