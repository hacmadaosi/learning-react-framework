import AddTask from "@/components/AddTask";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/axios";
import { visibleTaskLimit } from "@/lib/data";

const HomePage = () => {
  const [taskBuffer, setTaskBuffer] = useState([]);
  const [activeTaskCount, setActiveTaskCount] = useState(0);
  const [completeTaskCount, setCompleteTaskCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [dateQuery, setDateQuery] = useState("today");
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchTask();
  }, [dateQuery]);

  useEffect(() => {
    setPage(1);
  }, [filter, dateQuery]);

  const fetchTask = async () => {
    try {
      const res = await api.get(`/tasks?filter=${dateQuery}`);
      setTaskBuffer(res.data.tasks);
      setActiveTaskCount(res.data.activeCount);
      setCompleteTaskCount(res.data.completeCount);
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất tasks: ", error);
      toast.error("Lỗi xảy ra khi truy vấn tasks.");
    }
  };

  const filterTask = taskBuffer.filter((task) => {
    switch (filter) {
      case "active":
        return task.status == "active";
      case "completed":
        return task.status == "complete";
      default:
        return true;
    }
  });
  const visibleTask = filterTask.slice(
    (page - 1) * visibleTaskLimit,
    page * visibleTaskLimit
  );

  const totalPages = Math.ceil(filterTask.length / visibleTaskLimit);

  const handleTaskChanged = () => {
    fetchTask();
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    if (page > 1) setPage((prev) => prev - 1);
  };

  const handlePageChange = (newPage) => setPage(newPage);

  if (visibleTask.length === 0) handlePrevPage();

  return (
    <div className="min-h-screen w-full relative">
      {/* Radial Gradient Background from Top */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 10%, #fff 40%, #475569 100%)",
        }}
      />
      {
        <div className="container pt-8 mx-auto relative z-10">
          <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
            {/* Đầu trang */}
            <Header />

            {/* Tạo nhiệm vụ */}
            <AddTask handleNewTaskAdded={handleTaskChanged} />

            {/* Thống kê và bộ lọc */}
            <StatsAndFilters
              activeTaskCount={activeTaskCount}
              completedTaskCount={completeTaskCount}
              filter={filter}
              setFilter={setFilter}
            />

            {/* Danh sách các nhiệm vụ */}
            <TaskList
              filteredTasks={visibleTask}
              filter={filter}
              handleTaskChanged={handleTaskChanged}
            />

            {/* Phân trang và lọc theo ngày */}
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <TaskListPagination
                handleNextPage={handleNextPage}
                handlePrevPage={handlePrevPage}
                handleTaskChanged={handlePageChange}
                page={page}
                totalPages={totalPages}
              />
              <DateTimeFilter
                dateQuery={dateQuery}
                setDateQuery={setDateQuery}
              />
            </div>

            {/* Chân trang */}
            <Footer
              activeTaskCount={activeTaskCount}
              completedTaskCount={completeTaskCount}
            />
          </div>
        </div>
      }
    </div>
  );
};

export default HomePage;
