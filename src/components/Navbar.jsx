import React, { useState } from 'react';

export const CHAPTERS = [
  { id: 'hero', label: 'Home', title: 'Two Years of Us' },
  { id: 'story', label: 'Our Story', title: 'Two Years, One Story' },
  { id: 'memories', label: 'Memories', title: 'Little Moments' },
  { id: 'letter', label: 'Love Letter', title: 'For the Two of You' },
  { id: 'next-chapter', label: 'Next Chapter', title: 'A Little Love on the Way' },
  { id: 'baby-letter', label: 'To Little One', title: 'Letter to Baby' },
  { id: 'counter', label: '2 Years', title: 'Milestones & Time' },
  { id: 'forever', label: 'Forever', title: 'Forever & Beyond' },
];

export const Navbar = ({ couple, currentChapter, onSelectChapter }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (index) => {
    onSelectChapter(index);
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-container">
      <nav className="navbar-glass">
        {/* Logo / Monogram */}
        <button
          className="nav-brand"
          onClick={() => handleSelect(0)}
          aria-label="Go to Chapter 1"
        >
          <span className="brand-monogram">
            {couple.husband.charAt(0)} &amp; {couple.wife.charAt(0)}
          </span>
          <span className="brand-years">
            Chapter {currentChapter + 1} of {CHAPTERS.length}
          </span>
        </button>

        {/* Desktop Chapter Navigation Tabs */}
        <div className="nav-links-desktop">
          {CHAPTERS.map((chapter, idx) => (
            <button
              key={chapter.id}
              onClick={() => handleSelect(idx)}
              className={`nav-item-btn ${currentChapter === idx ? 'active' : ''}`}
            >
              <span className="nav-tab-number">{idx + 1}.</span>
              <span className="nav-tab-label">{chapter.label}</span>
              {currentChapter === idx && <span className="active-dot" />}
            </button>
          ))}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className={`mobile-menu-toggle ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className="bar" />
          <span className="bar" />
        </button>
      </nav>

      {/* Mobile Chapter Drawer */}
      <div className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-nav-inner">
          <p className="mobile-drawer-title">{couple.husband} &amp; {couple.wife}</p>
          <p className="mobile-drawer-subtitle">
            Chapter {currentChapter + 1} of {CHAPTERS.length} — {CHAPTERS[currentChapter].title}
          </p>
          <div className="mobile-nav-list">
            {CHAPTERS.map((chapter, idx) => (
              <button
                key={chapter.id}
                onClick={() => handleSelect(idx)}
                className={`mobile-nav-item ${currentChapter === idx ? 'active' : ''}`}
              >
                <span className="mobile-item-num">{idx + 1}.</span>
                <span>{chapter.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
