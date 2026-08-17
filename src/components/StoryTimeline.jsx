import React from 'react';
import { RingsIcon, SparkleIcon, BotanicalBranch, BabyFootprintsIcon, HeartIcon } from './Icons';

export const StoryTimeline = ({ storyTimeline, couple, onNext, onPrev }) => {
  const renderIcon = (iconType) => {
    switch (iconType) {
      case 'rings':
        return <RingsIcon size={20} className="timeline-svg-icon" />;
      case 'sparkle':
        return <BabyFootprintsIcon size={20} className="timeline-svg-icon baby-accent" />;
      case 'home':
        return <HeartIcon size={20} className="timeline-svg-icon" />;
      default:
        return <SparkleIcon size={20} className="timeline-svg-icon" />;
    }
  };

  return (
    <section id="story" className="chapter-view section-container timeline-section">
      {/* Section Header */}
      <div className="section-header-wrapper">
        <div className="section-ornament">
          <BotanicalBranch size={32} className="botanical-header-svg" />
        </div>
        <h2 className="section-title">{storyTimeline.heading || "Two Years, One Beautiful Story"}</h2>
        <p className="section-subtitle">
          {storyTimeline.subheading || "From the day two hearts became one, every ordinary moment became a memory worth keeping."}
        </p>
      </div>

      {/* Timeline Stream */}
      <div className="timeline-track-container">
        <div className="timeline-center-line" aria-hidden="true" />

        <div className="timeline-list">
          {storyTimeline.milestones.map((item, index) => {
            const isBabyChapter = item.tag.includes('NEXT CHAPTER');
            return (
              <div
                key={index}
                className={`timeline-card-wrapper visible ${index % 2 === 0 ? 'left' : 'right'} ${isBabyChapter ? 'is-next-chapter' : ''}`}
              >
                {/* Milestone Node */}
                <div className="timeline-node">
                  <div className="timeline-node-inner">
                    {renderIcon(item.icon)}
                  </div>
                </div>

                {/* Milestone Card */}
                <div className="timeline-card">
                  <div className="timeline-card-header">
                    <span className={`timeline-tag ${isBabyChapter ? 'baby-tag' : ''}`}>
                      {item.tag}
                    </span>
                    <span className="timeline-date">{item.date}</span>
                  </div>

                  <h3 className="timeline-card-title">{item.title}</h3>
                  <p className="timeline-card-desc">{item.description}</p>

                  {isBabyChapter && (
                    <div className="timeline-baby-badge">
                      <span className="baby-sparkle-symbol">✨</span>
                      <span>{couple.babyDueSeason || "A Little Miracle on the Way"}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chapter Action Buttons */}
      <div className="chapter-inline-actions">
        <button onClick={onPrev} className="btn-secondary-elegant">
          <span>← Home</span>
        </button>
        <button onClick={onNext} className="btn-primary-elegant">
          <span>View Our Memories</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </section>
  );
};
