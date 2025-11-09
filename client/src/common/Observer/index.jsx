import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom';
import { RiScrollToBottomLine } from "react-icons/ri";

const Observer = ({ children, to='/' }) => {
  const elementRef = useRef(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && entries[0].intersectionRatio == 1) {
        // Reset scroll position to top before navigation
        window.scrollTo({ top: 0, behavior: 'instant' });
        
        // Use setTimeout to ensure scroll reset happens before navigation
        setTimeout(() => {
          navigate(to);
        }, 10);
      }
    }, { threshold: 1 });
    
    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }
    
    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    }
  }, [navigate, to]);
  return (
    <div ref={elementRef} className='py-3 pb-16 w-full'>
      {children ?? (<RiScrollToBottomLine className='text-neutral-400 mx-auto text-4xl animate-bounce' />)}
    </div>
  );
}

export default Observer;
