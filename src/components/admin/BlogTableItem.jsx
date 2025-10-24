import { assets } from "../../assets/assets";
import api from "../../lib/api";
import toast from "react-hot-toast";

const BlogTableItem = ({ blog, fetchBlogs, index }) => {
  const deleteBlog = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );
    if (!confirmDelete) return;
    try {
      const { data } = await api.post(`/api/blog/delete`, { id: blog._id });
      if (data?.success) {
        toast.success(data.message || "Blog deleted successfully");
        fetchBlogs();
      } else {
        toast.error(data?.message || "Failed to delete blog");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || error.message || "Network error"
      );
    }
  };

  const togglePublish = async () => {
    try {
      const { data } = await api.post(`/api/blog/toggle-publish`, {
        id: blog._id,
      });

      if (data.success) {
        toast.success(data.message || "Blog status updated");
        await fetchBlogs();
      } else {
        toast.error(data.message || "Failed to update blog status");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const { title, createdAt } = blog;
  const BlogDate = new Date(createdAt);

  return (
    <tr className="border-y border-gray-300">
      <th className="px-2 py-4"> {index} </th>
      <td className="px-2 py-4"> {title} </td>
      <td className="px-2 py-4 max-sm:hidden"> {BlogDate.toLocaleString()} </td>
      <td className="px-2 py-4 max-sm:hidden">
        <p
          className={`${
            blog.isPublished ? "text-green-600" : "text-orange-700"
          }`}
        >
          {blog.isPublished ? "Published" : "Unpublished"}
        </p>
      </td>
      <td className="px-2 py-4 flex text-xs gap-3 items-center">
        <button
          onClick={togglePublish}
          className="border px-2 py-0.5 mt-1 rounded cursor-pointer disabled:opacity-60"
        >
          {blog.isPublished ? "unpublish" : "publish"}{" "}
        </button>

        <img
          src={assets.cross_icon}
          alt="delete"
          className="w-8 hover:scale-110 transition-all cursor-pointer"
          onClick={deleteBlog}
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;
