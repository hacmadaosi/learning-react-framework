import React from "react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { cn } from "@/lib/utils";

const TaskListPagination = ({
  handleNextPage,
  handlePrevPage,
  handleTaskChanged,
  page,
  totalPages,
}) => {
  const generatePages = () => {
    const pages = [];
    if (totalPages < 4) {
      for (let index = 0; index < totalPages; index++) {
        pages.push(index + 1);
      }
    } else {
      if (page < 2) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (page >= totalPages - 1) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", page, "...", totalPages);
      }
    }
    return pages;
  };
  const pagesToShow = generatePages();

  return (
    <div className="flex justify-center mt-4">
      <Pagination>
        <PaginationContent>
          {/* Quay về trang trước */}
          <PaginationItem>
            <PaginationPrevious
              onClick={page === 1 ? undefined : handlePrevPage}
              className={cn(
                "cursor-pointer ",
                page === 1 && "pointer-events-none opacity-50"
              )}
            />
          </PaginationItem>
          {pagesToShow.map((p, index) => (
            <PaginationItem key={index}>
              {p == "..." ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  isActive={p === page}
                  onClick={() => {
                    if (p !== page) handleTaskChanged(p);
                  }}
                  className={"cursor-pointer "}
                >
                  {p}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
          {/* Đi tới trang sau */}
          <PaginationItem>
            <PaginationNext
              onClick={page === totalPages ? undefined : handleNextPage}
              className={cn(
                "cursor-pointer ",
                (page === totalPages || totalPages == 0) &&
                  "pointer-events-none opacity-50"
              )}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default TaskListPagination;
