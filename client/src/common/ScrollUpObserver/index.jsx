import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { RiScrollToBottomLine } from "react-icons/ri";

const ScrollUpObserver = ({ children, to = '/' }) => {
  const elementRef = useRef(null);
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollUpAttempts = 0;
    let touchStartY = 0;
    let isAtTop = true;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      isAtTop = currentScrollY <= 10; // Allow some tolerance
      
      // If we're at the very top and user is trying to scroll up
      if (isAtTop && currentScrollY < lastScrollY) {
        scrollUpAttempts++;
        
        // Show the element after a few scroll up attempts
        if (scrollUpAttempts >= 2) {
          setIsVisible(true);
        }
      } else if (currentScrollY > 10) {
        // Reset if user scrolls down significantly
        scrollUpAttempts = 0;
        setIsVisible(false);
      }
      
      lastScrollY = currentScrollY;
    };

    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      if (!isAtTop) return;
      
      const touchY = e.touches[0].clientY;
      const deltaY = touchY - touchStartY;
      
      // If user is trying to pull down at the top (overscroll)
      if (deltaY > 30 && window.scrollY <= 10) {
        setIsVisible(true);
      }
    };

    const handleTouchEnd = () => {
      // Hide after a delay if no navigation occurred
      setTimeout(() => {
        if (window.scrollY <= 10) {
          setIsVisible(false);
        }
      }, 2000);
    };
    
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && entries[0].intersectionRatio >= 0.5 && isVisible) {
        // Reset scroll position to top before navigation
        window.scrollTo({ top: 0, behavior: 'instant' });
        
        // Use setTimeout to ensure scroll reset happens before navigation
        setTimeout(() => {
          navigate(to);
        }, 10);
      }
    }, { threshold: [0.5, 0.8, 1] });
    
    const currentElement = elementRef.current;
    
    // Add event listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    if (currentElement) {
      observer.observe(currentElement);
    }
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    }
  }, [navigate, to, isVisible]);

  return (
    <div 
      ref={elementRef} 
      className={`fixed top-0 left-0 right-0 z-50 py-2 w-full bg-gradient-to-b from-black/90 to-black/60 backdrop-blur-sm transition-all duration-300 ${
        isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
      }`}
      style={{ height: '50px' }}
    >
      <div className="flex justify-center items-center h-full">
        {children ?? (
          <div className="flex flex-col items-center text-neutral-300">
            <RiScrollToBottomLine className="text-xl animate-pulse" />
            <span className="text-xs">Scroll up to go back</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default ScrollUpObserver;
