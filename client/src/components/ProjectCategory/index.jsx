import { useInfiniteQuery } from "@tanstack/react-query";
import React, { useEffect, useRef, useState } from "react";
import { fetchProjects } from "@api/projects";
import Gallery from "@/common/Gallery";

const ProjectCategory = ({ category }) => {
  const [projects, setProjects] = useState([]);
  const loaderRef = useRef(null);
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, error } = useInfiniteQuery({
    queryKey: [category.key],
    queryFn: ({pageParam}) => fetchProjects(category.key, pageParam , 6),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      const { page, totalPages } = lastPage;
      return page < totalPages ? page + 1 : undefined;
    },
  });

  useEffect(() => {
    if (data?.pages) {
      const allProjects = data?.pages?.flatMap(page => page.projects) || [];
      setProjects(allProjects);
    }
  }, [data]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    }, { threshold: 0.1});
    observer.observe(loaderRef.current);
    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage]);

  return (
    <Gallery
      data={projects || []}
      isLoading={isLoading}
      error={error}
      isShowTitle={true}
      category_key={category.key}
      infiniteScroll={true}
      ref={loaderRef}
      isFetchingNextPage={isFetchingNextPage}
      hasNextPage={hasNextPage}
    />
  );
};

export default ProjectCategory;
