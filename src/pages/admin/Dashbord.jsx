import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import BlogTableItem from "../../components/admin/BlogTableItem";
import api from "../../lib/api";
import toast from "react-hot-toast";

const Dashbord = () => {
  const [dashbordData, setDashbordData] = useState({
    blogs: 0,
    comments: 0,
    drafts: 0,
    recentBlogs: [],
  });

  const fetchBlogs = async () => {
    try {
      // fetch dashboard data from server
      // endpoint: GET /api/admin/dashbord
      const { data } = await api.get("/api/admin/dashbord");
      if (data?.success) {
        setDashbordData(data.dashbordData);
      } else {
        toast.error(
          "Failed to fetch dashboard data: " +
            (data?.message || "unknown error")
        );
      }
    } catch (error) {
      toast.error(
        "Error fetching dashboard data: " + (error?.message || error)
      );
    }
  };
  useEffect(() => {
    fetchBlogs();
  }, []);
  return (
    <div className="flex-1 p-4 md:p-10 bg-blue-50/50">
      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-4 bg-white p-4 min-w-58 rounded shadow cursor-pointer hover:scale-105 transition-all">
          <img src={assets.dashboard_icon_1} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-600">
              {dashbordData.blogs}
            </p>
            <p className="text-gray-400 font-light">Blogs</p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 min-w-58 rounded shadow cursor-pointer hover:scale-105 transition-all">
          <img src={assets.dashboard_icon_2} alt="" />
          <div>
            <p className="text-xl font-semibold text-gray-600">
              {dashbordData.comments}
            </p>
            <p className="text-gray-400 font-light">Comments</p>
            <p className="text-sm text-gray-400">
              Approved: {dashbordData.approvedComments ?? "-"}
            </p>
          </div>
        </div>

        {dashbordData.drafts > 0 && (
          <div className="flex items-center gap-4 bg-white p-4 min-w-58 rounded shadow cursor-pointer hover:scale-105 transition-all">
            <img src={assets.dashboard_icon_3} alt="" />
            <div>
              <p className="text-xl font-semibold text-gray-600">
                {dashbordData.drafts}
              </p>
              <p className="text-gray-400 font-light">Drafts</p>
            </div>
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center gap-3 m-4 mt-4 text-gray-600">
          <img src={assets.dashboard_icon_4} alt="" />
          <p>Latest Blog</p>
        </div>

        <div className="relative max-w-4xl overflow-x-auto shadow rounded-lg scroll-bar-hide bg-white">
          <table className="w-full text-sm text-gray-500">
            <thead className="text-xs text-gray-600 text-left uppercase">
              <tr>
                <th scope="col" className="px-2 py-2 xl:p-6">
                  #
                </th>
                <th scope="col" className="px-2 py-2">
                  Blog Title
                </th>
                <th scope="col" className="px-2 py-2 max-sm:hidden">
                  Date
                </th>
                <th scope="col" className="px-2 py-2 max-sm:hidden">
                  Status
                </th>
                <th scope="col" className="px-2 py-2">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(dashbordData.recentBlogs) &&
              dashbordData.recentBlogs.length > 0 ? (
                dashbordData.recentBlogs.map((blog, index) => (
                  <BlogTableItem
                    key={blog._id}
                    blog={blog}
                    fetchBlogs={fetchBlogs}
                    index={index + 1}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-6 text-center text-gray-500"
                  >
                    No recent blogs
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
