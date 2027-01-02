import {useEffect, useState} from 'react';
import {Intro, Moon, Letter, Promises, Memories, Constellation, SafePlace, Finale} from './chapters';

const CHAPTERS = [Intro, Moon, Letter, Promises, Memories, Constellation, SafePlace, Finale];
const SPARKLES = ['❀', '✿', '❁', '✦', '✧', '♡', '❤', '✾'];

function SparkleField() {
  return (
    <div className="sparkle-field" aria-hidden="true">
      {Array.from({length: 22}, (_, i) => (
        <span
          key={i}
          className="sparkle"
          style={{
            left: `${(i * 47) % 100}%`,
            fontSize: `${0.7 + ((i * 13) % 10) / 12}rem`,
            animationDuration: `${9 + (i % 7) * 2.5}s`,
            animationDelay: `${(i % 9) * 1.3}s`,
          }}
        >
          {SPARKLES[i % SPARKLES.length]}
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(0);
  const isFirst = step === 0;
  const isLast = step === CHAPTERS.length - 1;
  const Chapter = CHAPTERS[step];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  return (
    <div className="app-shell">
      <SparkleField />
      <header className="topbar">
        {!isFirst && (
          <button className="back-btn" onClick={() => setStep(s => Math.max(0, s - 1))}>
            ← Go back
          </button>
        )}
        {isFirst && <span />}
        {/* <img className="logo" src="/images/ahmii-logo.png" alt="Ahmii Codes" /> */}
      </header>
      <main className="chapter-wrap">
        <Chapter
          onNext={isLast ? undefined : () => setStep(s => s + 1)}
          onBack={isFirst ? undefined : () => setStep(s => s - 1)}
        />
      </main>
    </div>
  );
}
