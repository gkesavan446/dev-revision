
import React, { useEffect } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {

  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Don't render modal if closed
  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>

          <button onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          {/* {children} */}
              <p>This is a reusable React modal.</p>
          
                  <button onClick={onClose}>
                    Close Modal
                  </button>
        </div>

      </div>
    </div>
  );
};

export default Modal;
