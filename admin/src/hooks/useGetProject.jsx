import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProjects } from '@/components/Project/slice'

const useGetProject = () => {
  const dispatch = useDispatch();
  const { allProjects, loading, errMsg, pagination } = useSelector((state) => state.project);
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10); // Fixed limit for now

  useEffect(() => {
    dispatch(getAllProjects({ page: currentPage, limit }));
  }, [dispatch, currentPage, limit]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const refreshProjects = () => {
    dispatch(getAllProjects({ page: currentPage, limit }));
  };

  return {
    allProjects,
    loading,
    errMsg,
    pagination,
    currentPage,
    handlePageChange,
    refreshProjects
  };
}

export default useGetProject
