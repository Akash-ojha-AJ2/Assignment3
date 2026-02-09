import { usePost } from "../context/PostContext";
import PostCard from "./PostCard";
import Pagination from "./Pagination";
import LoadingSpinner from "./LoadingSpinner";
import "./PostList.css"

const PostList = () =>{


    const {
       currentPost,
       currentPage,
       totalPage,
       loading,
       error,
       removePost,
       goToPage,
       goToNextPage,
       goToPrevPage
    } = usePost();

    if(loading){
        return <LoadingSpinner/>
    }

    return (
        <div className="post-list-conatiner">
            <h1 className="app-title"> Post List </h1>

            {error && (
                <div className="error-alert"> {error} </div>
            )}

            <div className="posts-grid">
                {currentPost.map((post) => (
                    <PostCard key={post.id} post={post} onRemove={removePost}/>
                ))}
            </div>
            {totalPage>0 && (
                <Pagination 
                currentPage={currentPage}
                totalPage={totalPage}
                onPageChange={goToPage}
                onPrev={goToPrevPage}
                onNext={goToNextPage}
                />
            )}

            <div className="post-count">
                showing {currentPost.length} posts out of {currentPost.length > 0 ? (currentPage - 1) * 6 + currentPost.length : 0} total post
            </div>
        </div>
    )

}

export default PostList;