"use client";

import { XIcon } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface MyModalProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function MyModal({
  title = "모달창",
  children,
  className = "",
  isOpen,
  onClose,
}: MyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef(null);

  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isTransparent, setIsTransparent] = useState(false);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      const modal = modalRef.current;
      const rect = modal.getBoundingClientRect();
      setPosition({
        x: (window.innerWidth - rect.width) / 2,
        y: 120,
      });
    }
  }, [isOpen]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest(".modal-header")) {
      setIsDragging(true);

      if (modalRef.current) {
        const rect = modalRef.current.getBoundingClientRect();
        setDragOffset({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging && modalRef.current) {
      const modal = modalRef.current;
      const rect = modal.getBoundingClientRect();

      let newX = e.clientX - dragOffset.x;
      let newY = e.clientY - dragOffset.y;

      const minVisiblePart = 80;

      newX = Math.max(-rect.width + minVisiblePart, newX);
      newX = Math.min(window.innerWidth - minVisiblePart, newX);
      newY = Math.max(0, newY);
      newY = Math.min(window.innerHeight - minVisiblePart, newY);

      setPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const handleBackgroundClick = () => {
    if (modalRef.current) {
      modalRef.current.style.opacity = "0.3";
      setIsTransparent(true);
    }
  };

  const handleModalClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (modalRef.current) {
      modalRef.current.style.opacity = "1";
      setIsTransparent(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        ref={backgroundRef}
        className={isTransparent ? "" : "fixed inset-0"}
        style={{ zIndex: 1000 }}
        onClick={handleBackgroundClick}
      />
      <div
        ref={modalRef}
        onClick={handleModalClick}
        onMouseDown={handleMouseDown}
        className={`bg-white border border-gray-300 rounded-lg drop-shadow-xl p-6 pt-4 fixed transition-opacity ${className}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          zIndex: 1001,
        }}
      >
        <div
          className="modal-header flex items-center gap-2 mb-4"
          style={{ cursor: isDragging ? "grabbing" : "grab" }}
        >
          <h2 className="text-md font-semibold">{title}</h2>
          <div className="gap-2 flex absolute right-4 top-3">
            <button
              onClick={handleClose}
              className="bg-red-500 hover:bg-red-600 hover:scale-110 hover:shadow-md hover:rotate-180 text-white rounded-full p-1 transition-all duration-300 ease-in-out"
            >
              <XIcon size={12} />
            </button>
          </div>
        </div>

        <div
          className="overflow-y-auto max-h-175"
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </>
  );
}
