import React from 'react';

// Utility function to ensure data tables are scrollable
export const ensureDataTableScrollable = (containerRef: React.RefObject<HTMLDivElement>) => {
  if (containerRef.current) {
    const container = containerRef.current;
    const hasVerticalScroll = container.scrollHeight > container.clientHeight;
    const hasHorizontalScroll = container.scrollWidth > container.clientWidth;
    
    // Set overflow styles based on scroll needs
    container.style.overflowY = hasVerticalScroll ? 'auto' : 'hidden';
    container.style.overflowX = hasHorizontalScroll ? 'auto' : 'hidden';
  }
};
