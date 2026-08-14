import { useState, useRef, useEffect } from 'react';
import { Document, Page } from 'react-pdf';
import { motion, AnimatePresence } from 'framer-motion';
import * as pdfjsLib from 'pdfjs-dist';
import type { Project } from '../../types';
import { MetricBadge } from './MetricBadge';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
}

// Standard carousel motion: next => outgoing exits left, incoming enters from
// right. Passed through AnimatePresence's `custom` so the exiting page resolves
// against the CURRENT direction — without it, AnimatePresence hands the exiting
// child the props it was rendered with, i.e. the direction from before the click.
const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 100 : -100 }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: direction > 0 ? -100 : 100 }),
};

export function ProjectCard({ project }: ProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPdfLoaded, setIsPdfLoaded] = useState(false);

  const goToPrevPage = () => {
    if (currentPage <= 1) return;
    setDirection(-1);
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const goToNextPage = () => {
    if (currentPage >= totalPages) return;
    setDirection(1);
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setTotalPages(numPages);
    setIsPdfLoaded(true);
  };

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipeThreshold = 50;
    const swipeVelocityThreshold = 500;
    const distance = info.offset.x;
    const velocity = info.velocity.x;

    // Decide intent from whichever signal crossed its threshold, then use that
    // same signal's sign — mixing them lets a left drag with a right-ward
    // flick-back resolve to "previous".
    const swipedFarEnough = Math.abs(distance) > swipeThreshold;
    const flickedFastEnough = Math.abs(velocity) > swipeVelocityThreshold;
    const signal = flickedFastEnough ? velocity : swipedFarEnough ? distance : 0;

    if (signal > 0) goToPrevPage();
    else if (signal < 0) goToNextPage();
  };

  // Track the card's content-box width so pages re-render at the right scale on
  // resize, not just at mount. contentRect excludes the card's padding, so this
  // is already the space a page can occupy.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new ResizeObserver(([entry]) => {
      setPageWidth(entry.contentRect.width-40);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPDFUrl = project.url.endsWith('.pdf');

  const preloadNextPage = currentPage < totalPages ? currentPage + 1 : null;
  const preloadPrevPage = currentPage > 1 ? currentPage - 1 : null;

  return (
    <div className="relative">
      <div ref={containerRef} className="group h-96 bg-[var(--color-container)]/60 border border-[var(--color-border)] rounded-[24px] flex flex-col overflow-hidden h-full w-full p-8 duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-container)]">
       
       {/* Project info */}
        <div className="flex flex-col gap-4 flex-1 pb-8">
          <div className="flex flex-col">
          
            <h3 className="font-['Playfair_Display'] font-bold text-3xl leading-10 text-[var(--color-primary)] m-0">
              {project.projectTitle}
            </h3>

            <div className="flex items-center flex-wrap gap-2 font-['Lato'] text-base text-[var(--color-secondary)]">
              <span className="font-bold opacity-80">{project.company}</span>
              <span className="opacity-80">/</span>
              <div className="flex flex-wrap gap-1 shrink-0">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <p className="font-['Lato'] font-normal text-lg leading-6 text-[var(--color-primary)] m-0">
              {project.description}
            </p>
          </div>

          {/* 
            <div className="flex flex-wrap gap-6 justify-start items-start pt-2">
              {project.metrics.map((metric) => (
                <MetricBadge key={metric.label} value={metric.value} label={metric.label} />
              ))}
            </div> 
          */}
        </div>

        {/* PDF/Image block */}
        <motion.div
          className="relative flex h-96 overflow-hidden rounded-[16px] flex-shrink-0 mb-6 shadow-[0_4px_12px_rgba(0,0,0,0.25)] items-start justify-center cursor-grab active:cursor-grabbing group-hover:h-auto [interpolate-size:allow-keywords] duration-300 ease-in-out transition-[height]"
          drag="x"
          dragElastic={0.2}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          animate={{ x: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          layout
        >
          <div className="gradient-bg p-4 w-full rounded-[16px] flex items-start justify-center overflow-hidden">
              <Document
                file={project.url}
                onLoadSuccess={onDocumentLoadSuccess}
                loading={<div className="w-full h-full flex items-center justify-center">loading /storytelling skill...</div>}
                error={<div className="w-full h-full flex items-center justify-center">Preview unavailable</div>}
              >
                {/* Render current page + adjacent pages stacked. Held back until
                    the card is measured — react-pdf reads width={0} as "use the
                    page's intrinsic size", which would flash at full scale. */}
                {pageWidth > 0 && preloadPrevPage !== null && (
                  <div className="absolute inset-0 opacity-0 pointer-events-none rounded-[16px] overflow-hidden" aria-hidden="true">
                    <Page
                      pageNumber={preloadPrevPage}
                      width={pageWidth}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                    />
                  </div>
                )}

                <AnimatePresence mode="wait" custom={direction} initial={false}>
                  <motion.div
                    key={currentPage}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className="flex items-center justify-center rounded-[8px] overflow-hidden w-full h-full"
                  >
                    {pageWidth > 0 && <Page pageNumber={currentPage} width={pageWidth} />}
                  </motion.div>
                </AnimatePresence>

                {pageWidth > 0 && preloadNextPage !== null && (
                  <div className="absolute inset-0 opacity-0 pointer-events-none" aria-hidden="true">
                    <Page
                      pageNumber={preloadNextPage}
                      width={pageWidth}
                      renderTextLayer={false}
                      renderAnnotationLayer={false}
                    />
                  </div>
                )}
              </Document>
            </div>    
            
          {/* Navigation arrows for PDF */}
          {isPDFUrl && totalPages > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 gap-4 items-center z-10 hidden group-hover:flex xs:flex">
              <button onPointerDownCapture={(e) => e.stopPropagation()} onClick={goToPrevPage} disabled={currentPage === 1 || !isPdfLoaded} aria-label="Previous page" className="bg-[var(--color-background)] hover:bg-[var(--color-background)]/80 disabled:opacity-50 p-3 rounded-full transition-all">
                <span className="text-[#21f4ff] font-bold text-lg">←</span>
              </button>
              <button onPointerDownCapture={(e) => e.stopPropagation()} onClick={goToNextPage} disabled={currentPage === totalPages || !isPdfLoaded} aria-label="Next page" className="bg-[var(--color-background)] hover:bg-[var(--color-background)]/80 disabled:opacity-50 p-3 rounded-full transition-all">
                <span className="text-[#21f4ff] font-bold text-lg">→</span>
              </button>
            </div>
          )}

          {/* Page indicator */}
          {isPDFUrl && totalPages > 1 && (
            <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium pointer-events-none">
              {!isPdfLoaded ? 'Loading…' : `${currentPage} / ${totalPages}`}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
