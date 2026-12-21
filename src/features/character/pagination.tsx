interface CharacterPaginationProps {
  currentPage: number;
  pages: number;
  onChange: (page: number) => void;
}

export function CharacterPagination({ currentPage, pages, onChange }: CharacterPaginationProps) {
  if (pages <= 0) {
    return null;
  }

  return (
    <nav aria-label="Character pages">
      <button type="button" disabled={currentPage <= 1} onClick={() => onChange(currentPage - 1)}>
        Previous
      </button>
      <span>
        Page {currentPage} of {pages}
      </span>
      <button
        type="button"
        disabled={currentPage >= pages}
        onClick={() => onChange(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}
