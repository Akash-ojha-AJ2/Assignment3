import "./Pagination.css"
const Pagination = ({currentPage, totalPage , onPageChange, onPrev, onNext}) =>{
    const renderPageNumber = ()=>{
        const pages = [];

        const maxVisiblePage = 5;

        let startPage = Math.max(1,currentPage - Math.floor(maxVisiblePage/2));
        let endPage = Math.min(totalPage, startPage + maxVisiblePage-1);

        if(endPage - startPAge + 1 < maxVisiblePage){
            startPage = Math.max(1, endPage - maxVisiblePage + 1);
        }

        for(let i = startPage; i<=endPage; i++){
            pages.push(
                <button 
                key={i}
                onClick={() =>onPageChange(i)}>
                {i}
                </button>
            );
        }
        return pages;
    }

    return (
        <div className="pagination-conatiner">
            <button className="nav-button" onClick={onPrev} disabled={currentPage===1}>
                prev
            </button>
            <div  className="page-number">
                {renderPageNumber}
            </div>
            <button className="nav-button" onClick={onNext} disabled={currentPage===totalPage}>next</button>
            <div className="page-info">
                page {currentPage} of {totalPage}
            </div>
        </div>
    )
}
export default Pagination;