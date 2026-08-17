import React from 'react';
import { WaxSealIcon, BotanicalBranch } from './Icons';

export const LoveLetter = ({ loveLetter, couple, onNext, onPrev }) => {
  return (
    <section id="letter" className="chapter-view section-container letter-section">
      <div className="section-header-wrapper">
        <span className="section-eyebrow">From the Heart</span>
        <h2 className="section-title">{loveLetter.heading || "For the Two of You"}</h2>
      </div>

      <div className="letter-outer-card">
        {/* Decorative corner flourishes */}
        <div className="letter-flourish top-left" aria-hidden="true">
          <BotanicalBranch size={50} />
        </div>
        <div className="letter-flourish bottom-right flip-both" aria-hidden="true">
          <BotanicalBranch size={50} />
        </div>

        {/* Wax Seal Detail */}
        <div className="letter-wax-seal-wrapper">
          <WaxSealIcon size={48} className="wax-seal" />
        </div>

        {/* Letter Parchment Paper Inner */}
        <div className="letter-paper-body">
          <p className="letter-salutation">
            {loveLetter.recipient || `Dear ${couple.husband} & ${couple.wife},`}
          </p>

          <div className="letter-content-paragraphs">
            <p className="letter-paragraph">
              Two years may sound like a short chapter, but in those <span className="handwritten-highlight">two golden years</span> you've created a lifetime of little moments — the sudden bursts of laughter, the quiet evening conversations, the adventures, the silly inside jokes, and all the tender memories that make your story uniquely yours.
            </p>

            <p className="letter-paragraph">
              Watching the two of you <span className="handwritten-highlight">grow together</span>, build a peaceful sanctuary, and stand by one another with so much patience and kindness has been nothing short of inspiring. You remind us what gentle, enduring love truly looks like.
            </p>

            <p className="letter-paragraph highlight-paragraph">
              And now, your story is about to blossom into <span className="handwritten-highlight">the most extraordinary chapter</span> yet. A sweet little life is on the way, blessed with the two best parents anyone could ever dream of.
            </p>
          </div>

          <div className="letter-signature-block">
            <p className="letter-closing">{loveLetter.closing || "May your days always be filled with warmth and light."}</p>
            <p className="letter-signoff handwritten-signoff">
              {loveLetter.signoff || "Happy 2nd Anniversary ❤️"}
            </p>
            <p className="letter-author-name">{couple.authorSignature}</p>
          </div>
        </div>
      </div>

      {/* Chapter Action Buttons */}
      <div className="chapter-inline-actions">
        <button onClick={onPrev} className="btn-secondary-elegant">
          <span>← Memories</span>
        </button>
        <button onClick={onNext} className="btn-primary-elegant">
          <span>A Beautiful Surprise ✨</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </section>
  );
};
