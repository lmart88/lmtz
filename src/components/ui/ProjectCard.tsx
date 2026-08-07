import { useState, Suspense, useRef, useEffect } from 'react';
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

export function ProjectCard({ project }: ProjectCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [containerWidth, setContainerWidth] = useState(912);
  const [direction, setDirection] = useState(0);

  const handlePrevPage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection(-1);
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection(1);
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setTotalPages(numPages);
  };

  const handleDragEnd = (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
    const swipeThreshold = 50;
    const swipeVelocityThreshold = 500;
    const distance = info.offset.x;
    const velocity = info.velocity.x;

    if (Math.abs(distance) > swipeThreshold || Math.abs(velocity) > swipeVelocityThreshold) {
      if (distance > 0 || velocity > swipeVelocityThreshold) {
        setDirection(-1);
        setCurrentPage((prev) => Math.max(1, prev - 1));
      } else if (distance < 0 || velocity < -swipeVelocityThreshold) {
        setDirection(1);
        setCurrentPage((prev) => Math.min(totalPages, prev + 1));
      }
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);
    }
  }, []);

  const isPDFUrl = project.url.endsWith('.pdf');

  return (
    <div className="relative">
      <div ref={containerRef} className="group bg-[var(--color-container)]/60 border border-[var(--color-border)] rounded-[24px] flex flex-col h-full w-full p-8 group duration-300 hover:border-[var(--color-accent)] hover:bg-[var(--color-container)]">
        {/* PDF/Image block */}
        <motion.div
          className="relative flex w-full h-96 overflow-hidden rounded-[16px] flex-shrink-0 bg-white mb-6 shadow-[0_4px_12px_rgba(0,0,0,0.25)] items-center justify-center cursor-grab active:cursor-grabbing"
          drag="x"
          dragElastic={0.2}
          whileHover={{ height: 'auto' }}
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          animate={{ x: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, duration: 0.3, ease: "easeInOut" }}
          layout
        >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 1, x: direction > 0 ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 1, x: direction > 0 ? 100 : -100 }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
                className="flex items-center justify-center"
              >
                <Suspense fallback={<div className="w-full h-full flex items-center justify-center">Loading PDF...</div>}>
                  <Document 
                    file={project.url} 
                    onLoadSuccess={onDocumentLoadSuccess} 
                    loading={
                      <div className="w-full h-320 items-center justify-center text-[var(--color-background)]">Loading...</div>
                      }>
                    <Page pageNumber={currentPage} width={containerWidth - 64} />
                  </Document>
                </Suspense>
              </motion.div>
            </AnimatePresence>

          {/* Navigation arrows for PDF */}
          {isPDFUrl && totalPages > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 items-center z-10 hidden group-hover:block xs:block">
              <button onClick={(e) => handlePrevPage(e)} disabled={currentPage === 1} className="bg-[var(--color-background)] hover:bg-[var(--color-background)]/80 disabled:opacity-50 p-3 rounded-full transition-all">
                <span className="text-[#21f4ff] font-bold text-lg">←</span>
              </button>
              <button onClick={(e) => handleNextPage(e)} disabled={currentPage === totalPages} className="bg-[var(--color-background)] hover:bg-[var(--color-background)]/80 disabled:opacity-50 p-3 rounded-full transition-all">
                <span className="text-[#21f4ff] font-bold text-lg">→</span>
              </button>
            </div>
          )}

          {/* Page indicator */}
          {isPDFUrl && totalPages > 1 && (
            <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium pointer-events-none">
              {currentPage} / {totalPages}
            </div>
          )}
        </motion.div>

        <div className="flex flex-col gap-4 flex-1">
          <div className="flex flex-col gap-2">
            <div className="flex items-center flex-wrap gap-2 font-['Lato'] text-base text-[var(--color-secondary)]">
              <span className="font-bold opacity-80">{project.company}</span>
              <span className="opacity-80">/</span>
              <div className="flex flex-wrap gap-1 shrink-0">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <h3 className="font-['Playfair_Display'] font-bold text-3xl leading-10 text-[var(--color-primary)] m-0">
              {project.projectTitle}
            </h3>

            <p className="font-['Lato'] font-normal text-lg leading-6 text-[var(--color-secondary)] m-0">
              {project.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-6 justify-start items-start pt-2">
            {project.metrics.map((metric) => (
              <MetricBadge key={metric.label} value={metric.value} label={metric.label} />
            ))}
          </div>
        </div>
      </div>
      
    </div>
  );
}
