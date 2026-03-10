import React from "react";
import { Button } from "react-bootstrap";

function PaginationControls({ page, totalPages, onPageChange }) {
  return (
    <div className="d-flex justify-content-center gap-2 my-4 flex-wrap">
      <Button onClick={() => onPageChange(1)} disabled={page === 1}>
        First
      </Button>
      <Button onClick={() => onPageChange(page - 1)} disabled={page === 1}>
        Previous
      </Button>
      <span className="align-self-center">
        Page {page} of {totalPages}
      </span>
      <Button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}>
        Next
      </Button>
      <Button onClick={() => onPageChange(totalPages)} disabled={page === totalPages}>
        Last
      </Button>
    </div>
  );
}

export default PaginationControls;