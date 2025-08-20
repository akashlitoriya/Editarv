import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getAllProjects } from '@/components/Project/slice'

const useGetProject = () => {
  const dispatch = useDispatch();
  const { allProjects, loading, errMsg } = useSelector((state) => state.project);
  useEffect(() => {
    dispatch(getAllProjects());
  }, [dispatch]);

  return {
    allProjects,
    loading,
    errMsg
  };
}

export default useGetProject
