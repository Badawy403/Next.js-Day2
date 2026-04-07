import Link from "next/link";
import { useRouter } from "next/router";

const index = ({ blog }) => {
  console.log(blog);
  return (
    <div className="container p-10">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-700 mb-4">{blog.body}</p>
      <div className="flex items-center justify-between"></div>
      {blog.tags.map((tag, index) => (
        <span
          key={index}
          className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded-full"
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

export default index;
export async function getServerSideProps(context) {
  const { blogID } = context.params;
  console.log(blogID);
  const res = await fetch(`https://dummyjson.com/posts/${blogID}`);
  const blog = await res.json();
  return {
    props: { blog },
  };
}
