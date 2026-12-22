import { useState } from "react";
import { Pagination } from "@steward-apps/ui";

export function Basic() {
  const [page, setPage] = useState(1);
  return <Pagination totalPages={5} currentPage={page} onPageChange={setPage} />;
}

/** Pages far from the current one fold away. */
export function ManyPages() {
  const [page, setPage] = useState(8);
  return <Pagination totalPages={24} currentPage={page} onPageChange={setPage} />;
}

export function WithSummary() {
  const [page, setPage] = useState(2);
  const size = 25;
  const total = 118;
  return (
    <div className="flex flex-col items-center gap-4">
      <Pagination totalPages={Math.ceil(total / size)} currentPage={page} onPageChange={setPage} />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {(page - 1) * size + 1} to {Math.min(page * size, total)} of {total} members
      </p>
    </div>
  );
}
