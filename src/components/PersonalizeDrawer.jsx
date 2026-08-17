import React, { useState } from 'react';
import { CloseIcon, SparkleIcon } from './Icons';

export const PersonalizeDrawer = ({
  currentCouple,
  onUpdateCouple,
  isOpen: externalIsOpen,
  onClose: externalOnClose,
  showTrigger = true,
}) => {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const isControlled = typeof externalIsOpen !== 'undefined';
  const isOpen = isControlled ? externalIsOpen : internalIsOpen;
  const setIsOpen = isControlled ? (val) => !val && externalOnClose?.() : setInternalIsOpen;

  const [formData, setFormData] = useState({
    husband: currentCouple.husband || '',
    wife: currentCouple.wife || '',
    weddingDate: currentCouple.weddingDate || '',
    formattedWeddingDate: currentCouple.formattedWeddingDate || '',
    babyDueSeason: currentCouple.babyDueSeason || '',
    authorSignature: currentCouple.authorSignature || '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateCouple(formData);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop floating trigger (hidden on mobile in favor of bottom dock) */}
      {showTrigger && (
        <button
          onClick={() => (isControlled ? externalOnClose?.(true) : setInternalIsOpen(true))}
          className="personalize-trigger-btn"
          title="Personalize names and dates"
          aria-label="Personalize names and dates"
        >
          <SparkleIcon size={16} />
          <span>Customize Names</span>
        </button>
      )}

      {/* Modal / Drawer */}
      {isOpen && (
        <div className="personalize-modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="personalize-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-handle-bar" />

            <div className="personalize-header">
              <div>
                <h3 className="personalize-title">Personalize Your Keepsake</h3>
                <p className="personalize-subtitle">
                  Live preview your brother &amp; sister-in-law's details. (You can also edit <code>src/data/config.js</code>)
                </p>
              </div>
              <button
                className="personalize-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close customizer"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="personalize-form">
              <div className="form-group">
                <label>Brother's Name</label>
                <input
                  type="text"
                  name="husband"
                  value={formData.husband}
                  onChange={handleChange}
                  placeholder="e.g. Aditya"
                  required
                />
              </div>

              <div className="form-group">
                <label>Sister-in-Law's Name</label>
                <input
                  type="text"
                  name="wife"
                  value={formData.wife}
                  onChange={handleChange}
                  placeholder="e.g. Ananya"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Wedding Date (for counter)</label>
                  <input
                    type="date"
                    name="weddingDate"
                    value={formData.weddingDate}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Formatted Date (display)</label>
                  <input
                    type="text"
                    name="formattedWeddingDate"
                    value={formData.formattedWeddingDate}
                    onChange={handleChange}
                    placeholder="e.g. May 18, 2024"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Baby Expected Season / Date</label>
                <input
                  type="text"
                  name="babyDueSeason"
                  value={formData.babyDueSeason}
                  onChange={handleChange}
                  placeholder="e.g. Winter 2026 or Coming Soon"
                />
              </div>

              <div className="form-group">
                <label>Your Signature (Closing Dedication)</label>
                <input
                  type="text"
                  name="authorSignature"
                  value={formData.authorSignature}
                  onChange={handleChange}
                  placeholder="e.g. With lots of love, Your Sister"
                />
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setIsOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-save-personalize">
                  Apply Details Live ✨
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
