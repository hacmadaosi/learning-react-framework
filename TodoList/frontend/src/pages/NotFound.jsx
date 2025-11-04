import React from "react";

const NotFound = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen text-center bg-slate-50">
      <img
        src="404_NotFound.png"
        alt="Not Found"
        className="max-w-full mb-6 w-96"
      />
      <p className="text-xl font-semibold">
        Đường dẫn không hợp lệ - vui lòng quay về trang chủ
      </p>
      <a
        href="/"
        className="inline-block px-6 py-3 mt-6 font-medium text-white transition shadow-md bg-primary rounded-2xl hover:bg-primary-dark"
      >
        Quay về trang chủ
      </a>
    </div>
  );
};

export default NotFound;
