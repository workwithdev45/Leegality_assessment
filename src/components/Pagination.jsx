const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    const allPages = [];
    for (let pageNo = 1; pageNo <= totalPages; pageNo++) {
      allPages.push(pageNo);
    }
    return allPages;
  }

  const pages = [1];
  const from = Math.max(2, currentPage - 1);
  const to = Math.min(totalPages - 1, currentPage + 1);

  if (from > 2) pages.push('...');
  for (let pageNo = from; pageNo <= to; pageNo++) {
    pages.push(pageNo);
  }
  if (to < totalPages - 1) pages.push('...');

  pages.push(totalPages);
  return pages;
};

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pageNumbers = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
        Prev
      </button>

      {pageNumbers.map((pageNo, index) => {
        if (pageNo === '...') {
          return <span key={'dots' + index} className="dots">...</span>;
        }

        return (
          <button
            key={pageNo}
            className={pageNo === currentPage ? 'active' : ''}
            onClick={() => onPageChange(pageNo)}
          >
            {pageNo}
          </button>
        );
      })}

      <button disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
        Next
      </button>
    </nav>
  );
};

export default Pagination;
