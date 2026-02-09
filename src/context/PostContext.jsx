import React, { createContext, useState, useEffect, useContext } from "react";
import { fetchPost } from "../services/api";

const PostContext = createContext();

export const usePost = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error("usePost must be used within PostProvider");
  }
  return context;
};

export const PostProvider = ({ children }) => {
  const [allPost, setAllPost] = useState([]);
  const [currentPost, setCurrentPost] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const POST_PER_PAGE = 6;

  useEffect(() => {
    setTotalPage(Math.ceil(allPost.length / POST_PER_PAGE));
  }, [allPost]);

  useEffect(() => {
    const startIndex = (currentPage - 1) * POST_PER_PAGE;
    const endIndex = startIndex + POST_PER_PAGE;
    setCurrentPost(allPost.slice(startIndex, endIndex));
  }, [currentPage, allPost]);

  useEffect(() => {
    const loadPost = async () => {
      try {
        setLoading(true);
        const posts = await fetchPost();
        await new Promise(resolve => setTimeout(resolve, 1000));
        setAllPost(posts);
        setError(null);
      } catch (err) {
        setError("Failed to fetch posts");

        const mockPost = Array.from({ length: 50 }, (_, i) => ({
          id: i + 1,
          title: getMockTitle(i),
          body: getMockContent(i),
          date: getMockDate()
        }));
        setAllPost(mockPost);
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, []);

  const removePost = (postId) => {
    setAllPost(prev => {
      const updated = prev.filter(post => post.id !== postId);
      if (currentPost.length === 1 && currentPage > 1) {
        setCurrentPage(p => p - 1);
      }
      return updated;
    });
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPage) {
      setCurrentPage(page);
    }
  };

  const value = {
    allPost,
    currentPost,
    currentPage,
    totalPage,
    loading,
    error,
    removePost,
    goToPage,
    goToNextPage: () => currentPage < totalPage && setCurrentPage(p => p + 1),
    goToPrevPage: () => currentPage > 1 && setCurrentPage(p => p - 1)
  };

  return (
    <PostContext.Provider value={value}>
      {children}
    </PostContext.Provider>
  );
};

const getMockTitle = (index) => {
  const titles = ["Title One", "Title Two", "Title Three"];
  return titles[index % titles.length];
};

const getMockContent = (index) => {
  const contents = ["Content One", "Content Two", "Content Three"];
  return contents[index % contents.length];
};

const getMockDate = () => "09/02/2026";
