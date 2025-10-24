import { assets } from "../../assets/assets";
import api from "../../lib/api";
import toast from "react-hot-toast";

const CommentTableItem = ({ comment, fetchComments }) => {
  const { blog, createdAt, _id } = comment;
  const BlogDate = new Date(createdAt);

  const handleApprove = async () => {
    try {
      const { data } = await api.post("/api/admin/approve-comment", {
        id: _id,
      });
      if (data?.success) {
        toast.success(data.message || "Comment approved successfully");
        fetchComments();
      } else {
        toast.error(data?.message || "Failed to approve comment");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "Failed to approve comment"
      );
    }
  };

  const handleDelete = async () => {
    try {
      const { data } = await api.post("/api/admin/delete-comment", { id: _id });
      if (data?.success) {
        toast.success(data.message || "Comment deleted successfully");
        fetchComments();
      } else {
        toast.error(data?.message || "Failed to delete comment");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete comment");
    }
  };

  return (
    <tr className="border-y border-gray-300">
      <td className="px-6 py-4">
        <b className="font-medium text-gray-600">Blog</b> : {blog.title}
        <br />
        <br />
        <b className="font-medium text-gray-600">Name</b> : {comment.name}
        <br />
        <b className="font-medium text-gray-600">Comment</b> : {comment.content}
      </td>
      <td className="px-6 py-4 max-sm:hidden">{BlogDate.toLocaleString()}</td>
      <td className="px-6 py-4 ">
        <div className="inline-flex items-center gap-4">
          {!comment.isApproved ? (
            <img
              src={assets.tick_icon}
              onClick={handleApprove}
              className="w-5 hover:scale-110 transition-all cursor-pointer"
            />
          ) : (
            <p className="text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1">
              Approved
            </p>
          )}

          <img
            src={assets.bin_icon}
            alt=""
            onClick={handleDelete}
            className="w-5 hover:scale-110 transition-all cursor-pointer"
          />
        </div>
      </td>
    </tr>
  );
};

export default CommentTableItem;
