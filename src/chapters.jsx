import {useState} from 'react';

const img = (name) => `/images/${name}`;

function FlipCard({image, title, text}) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button className={`flip-card ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped(f => !f)}>
      <div className="flip-inner">
        <div className="flip-front">
          <img src={img(image)} alt={title} />
          <h3>{title}</h3>
          <span className="tap-hint">TAP TO READ</span>
        </div>
        <div className="flip-back">
          <div className="flip-back-head">
            <h4>{title}</h4>
            <img src={img(image)} alt="" />
          </div>
          <p>{text}</p>
          <span className="tap-hint">TAP TO FLIP BACK</span>
        </div>
      </div>
    </button>
  );
}

export function Intro({onNext}) {
  return (
    <section className="chapter intro">
      <img className="intro-gif" src={img('bubu-hug.gif')} alt="Bubu & Dudu hug" />
      <p className="kicker">A LITTLE SOMETHING FROM ME TO YOU</p>
      <h1 className="title-big">For my <em>Jaan</em></h1>
      <p className="intro-msg">
        Jaan, you are my everything. A small place made just for you — to say
        that you matter, that you're loved, and that I'm always here
      </p>
      <button className="btn-primary" onClick={onNext}>Begin 💗</button>
    </section>
  );
}

const moonCards = [
  {image: 'kitten-bouquet.png', title: 'Your voice', text: 'The way you talk, Jaan, feels like home. I could listen to you forever.'},
  {image: 'cute-cat.png', title: 'Your softness', text: 'There is a quiet kindness in you, Jaan, that makes the whole world feel gentler.'},
  {image: 'bubu-kiss.png', title: 'Your care', text: 'The way you notice the little things, Jaan — that is love, and I feel it every day.'},
  {image: 'bear-sad.png', title: 'Your heart', text: 'Pure, honest, and brave. You feel things deeply, Jaan, and that is your magic.'},
  {image: 'bears-hug.png', title: 'Just you', text: 'Nothing needs to be added. Exactly as you are, Jaan — that is the part I love most.'},
];

export function Moon({onNext}) {
  return (
    <section className="chapter chapter-wide">
      <p className="kicker">CHAPTER II — MY MOON</p>
      <h2 className="title">Jaan is my <em>moon</em></h2>
      <p className="subtitle">The quiet light I turn to on every dark night.</p>
      <div className="flip-grid">
        {moonCards.map(c => <FlipCard key={c.title} {...c} />)}
      </div>
      <button className="btn-primary" onClick={onNext}>Continue 💗</button>
    </section>
  );
}

const letterParas = [
  'My dearest Jaan,',
  'If I had a thousand words, I would still come back to the simple ones — I love you, Jaan. Quietly, completely, and without conditions.',
  'You are my favourite thought in the morning, my softest place at night, and every steady feeling in between.',
  'You make ordinary days feel like something worth keeping. A glance, a smile, a quiet hello — small things that turn into the best parts of my day.',
  'I want the slow mornings with you, the long walks, the silly laughs, and every silence that doesn\'t need a single word.',
  'Whatever the world brings, Jaan, I\'m staying. Through the bright days and the heavy ones. Always.',
];

export function Letter({onNext}) {
  return (
    <section className="chapter">
      <p className="kicker">CHAPTER III</p>
      <h2 className="title">A little letter <em>for Jaan</em></h2>
      <article className="letter-paper">
        {letterParas.map((p, i) => (
          <p key={i} className={i === 0 ? 'letter-salute' : ''}>{p}</p>
        ))}
        <p className="letter-sign">— Yours, always, Jaan</p>
      </article>
      <button className="btn-primary" onClick={onNext}>Continue 💗</button>
    </section>
  );
}

const HUG_IMGS = ['kitten-bouquet.png', 'bubu-hug.gif', 'mochi-hug.png', 'bears-hug.png', 'bubu-kiss.png'];

function HugButton() {
  const [idx, setIdx] = useState(0);
  const [pop, setPop] = useState(false);
  const hug = () => {
    setIdx(i => (i + 1) % HUG_IMGS.length);
    setPop(true);
    setTimeout(() => setPop(false), 450);
  };
  return (
    <button className={`hug-btn ${pop ? 'pop' : ''}`} onClick={hug} aria-label="tap for a hug">
      <img src={img(HUG_IMGS[idx])} alt="tap for hug" />
      <span>tap for a hug</span>
    </button>
  );
}

function PromiseList({items, badge = '❀'}) {
  const [open, setOpen] = useState(null);
  return (
    <div className="promise-list">
      {items.map((it, i) => (
        <div className="promise-item" key={it.title}>
          <span className="promise-badge" aria-hidden="true">{badge}</span>
          <button
            className={`promise-btn ${open === i ? 'open' : ''}`}
            onClick={() => setOpen(open === i ? null : i)}
          >
            <span className="pointer-glow" aria-hidden="true" />
            <span className="promise-head">
              <span className="promise-num">Nº {String(i + 1).padStart(2, '0')}</span>
              <span className="promise-title">{it.title}</span>
              <span className="promise-chev">›</span>
            </span>
          </button>
          <div className={`promise-panel ${open === i ? 'open' : ''}`}>
            <div className="promise-panel-inner">
              <div className="promise-divider" />
              <p>{it.text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

const promiseItems = [
  {icon: '☾', title: "I'll always listen", text: 'Your words matter to me, Jaan — the loud ones, the quiet ones, the ones you almost don\'t say. I\'m here for all of it.'},
  {icon: '✦', title: "I'll always be gentle", text: 'With you I want to be my softest self. No sharp edges, no hurry — just warmth, always.'},
  {icon: '∞', title: "You'll never lose me", text: 'Distance, days, storms — none of it changes this. I\'m not going anywhere, Jaan.'},
  {icon: '♡', title: "I'm choosing us", text: 'Every ordinary day, I choose you again. That\'s a promise I plan to keep forever.'},
  {icon: '✿', title: "I'm your safe place", text: 'When the world feels heavy, come to me. You\'ll always find a soft landing here.'},
  {icon: '❤', title: "I won't change on you", text: 'Who I am with you is who I want to be. You\'ve made me better, Jaan — and I won\'t let you go.'},
];

function TimelinePromise({items, badge = '❀'}) {
  const [open, setOpen] = useState(null);
  return (
    <div className="timeline">
      <div className="timeline-line" aria-hidden="true" />
      {items.map((it, i) => {
        const side = i % 2 === 0 ? 'left' : 'right';
        return (
          <div className={`tl-item ${side}`} key={it.title}>
            <button
              className={`promise-btn tl-card ${open === i ? 'open' : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
              style={{gridColumn: side === 'left' ? 1 : 3}}
            >
              <span className="pointer-glow" aria-hidden="true" />
              <span className="promise-head">
                <span className="promise-num">Nº {String(i + 1).padStart(2, '0')}</span>
                <span className="promise-title">{it.title}</span>
                <span className="promise-chev">›</span>
              </span>
              <span className="promise-panel">
                <span className="promise-panel-inner">
                  <span className="promise-divider" />
                  <span className="promise-text">{it.text}</span>
                </span>
              </span>
            </button>
            <button
              className={`tl-badge ${open === i ? 'open' : ''}`}
              onClick={() => setOpen(open === i ? null : i)}
              aria-label={it.title}
            >{badge}</button>
          </div>
        );
      })}
    </div>
  );
}

export function Promises({onNext}) {
  return (
    <section className="chapter">
      <p className="kicker">CHAPTER IV</p>
      <h2 className="title-script">
        A few promises
        <span className="script-line">for my Jaan</span>
      </h2>
      <p className="deco-row" aria-hidden="true">🎀&nbsp; ♡&nbsp; 💗&nbsp; ✦&nbsp; ❀</p>
      <p className="subtitle">Six small promises — kept in my heart, for you, Jaan.</p>
      <HugButton />
      <TimelinePromise items={promiseItems} />
      <button className="btn-primary" onClick={onNext}>Continue 💗</button>
    </section>
  );
}

const memories = [
  {image: 'couple-1.jpg', caption: 'With Jaan 🌸'},
  {image: 'couple-2.jpg', caption: 'Strolling with Jaan ☕'},
  {image: 'couple-3.jpg', caption: "Jaan ki smile 🌅"},
  {image: 'couple-4.jpg', caption: 'Our little world 🌙'},
  {image: 'couple-5.jpg', caption: 'Golden hours ☀️'},
  {image: 'couple-6.jpg', caption: 'Forever us 💕'},
];

function MemoryCard({m, n, featured = false, className = ''}) {
  return (
    <div className={`memory-glass ${featured ? 'featured' : ''} ${className}`}>
      <div className="memory-card">
        <img src={img(m.image)} alt={m.caption} loading="lazy" />
        <div className="memory-overlay" />
        <div className="memory-caption">
          <div className="memory-name">{m.caption}</div>
          <div className="memory-num">MEMORY · {String(n).padStart(2, '0')}</div>
        </div>
      </div>
    </div>
  );
}

function LockedCard({m, n, unlocked, onUnlock}) {
  return (
    <button className={`locked-card ${unlocked ? 'unlocked' : ''}`} onClick={onUnlock}>
      <img src={img(m.image)} alt="" />
      <div className="locked-overlay" />
      {unlocked ? (
        <div className="memory-caption locked-caption">
          <div className="memory-name">{m.caption}</div>
          <div className="memory-num">MEMORY · {String(n).padStart(2, '0')}</div>
        </div>
      ) : (
        <div className="locked-center">
          <span className="lock-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
          </span>
          <span className="locked-title">Locked in Time</span>
          <span className="locked-sub">EPISODE TO VIEW</span>
        </div>
      )}
    </button>
  );
}

export function Memories({onNext}) {
  const [unlocked, setUnlocked] = useState({});
  return (
    <section className="chapter">
      <p className="kicker">CHAPTER V — US</p>
      <h2 className="title title-mixed">Jaan is my <span className="script-word">favourite</span> place</h2>
      <p className="subtitle">Made with love, in every little detail.</p>
      <div className="gallery">
        <MemoryCard className="g1" m={memories[0]} n={1} />
        <MemoryCard className="g2 featured" m={memories[1]} n={2} featured />
        <MemoryCard className="g3" m={memories[2]} n={3} />
      </div>
      <div className="locked-row">
        {memories.slice(3).map((m, i) => (
          <LockedCard
            key={i}
            m={m}
            n={i + 4}
            unlocked={!!unlocked[i]}
            onUnlock={() => setUnlocked(u => ({...u, [i]: !u[i]}))}
          />
        ))}
      </div>
      <p className="sign-off script-sign">Yours, always.</p>
      <button className="btn-pill" onClick={onNext}>Continue ✨</button>
    </section>
  );
}

const stars = [
  {label: 'OUR HOME', wish: 'A little place that smells like us — where I can always find you.'},
  {label: 'EVERY DAY', wish: 'Ordinary mornings with you are my favourite kind of ordinary.'},
  {label: 'LOOKING AFTER YOU', wish: 'I want to be the one who notices when you\'re tired, and makes it better.'},
  {label: 'THROUGH IT ALL', wish: 'Whatever comes, we face it side by side. I\'m not letting go of your hand.'},
  {label: 'GROWING OLD', wish: 'Grey hairs, slow walks, same moon — I want all of it, with you.'},
  {label: 'SAME MOON', wish: 'Different skies, same moon. However far, you\'re never really far.'},
];

export function Constellation({onNext}) {
  const [active, setActive] = useState(null);
  return (
    <section className="chapter">
      <p className="kicker">CHAPTER VI — OUR FOREVER</p>
      <h2 className="title">Jaan &amp; Me — a constellation <em>of our dreams</em></h2>
      <p className="subtitle">Tap each star — a quiet wish for the life I want with you.</p>
      <div className="constellation">
        {stars.map((s, i) => (
          <button
            key={s.label}
            className={`star star-${i + 1} ${active === i ? 'lit' : ''}`}
            onClick={() => setActive(active === i ? null : i)}
          >
            <span className="star-dot">✦</span>
            <span className="star-label">{s.label}</span>
          </button>
        ))}
      </div>
      <p className="wish-text">{active !== null ? stars[active].wish : 'tap a star...'}</p>
      <button className="btn-primary" onClick={onNext}>Continue 🕊</button>
    </section>
  );
}

const safeItems = [
  {title: "I'll always listen", text: 'To you, Jaan — the loud things, the quiet things, I want to hear all of it.'},
  {title: "I'll always understand", text: 'You don\'t have to explain yourself to me. I\'ll meet you where you are.'},
  {title: "I'll always support you", text: 'Your dreams are mine too. I\'ll be your loudest cheerleader, always.'},
  {title: "I'll always protect you", text: 'From worries, from noise, from anything that disturbs your peace.'},
  {title: "I'll stand beside you", text: 'Not in front, not behind — beside you. Always, Jaan.'},
  {title: "I'll always be proud of you", text: 'For who you are, not what you do. I\'m proud of you every single day.'},
];

export function SafePlace({onNext}) {
  const [closed, setClosed] = useState({});
  return (
    <section className="chapter safe-chapter">
      <div className="safe-head">
        <p className="kicker">Chapter VII — Safe Place</p>
        <h2 className="title-script">
          No matter what happens —
          <span className="script-line">I'm right here.</span>
        </h2>
      </div>
      <div className="breathe-wrap">
        <div className="breathe-glow" aria-hidden="true" />
        <div className="breathe-inner">
          <img src={img('bears-hug.png')} alt="bears hug" />
        </div>
        <p className="breathe-text">— breathe with me —</p>
      </div>
      <div className="safe-grid">
        {safeItems.map((it, i) => (
          <button
            className={`safe-card ${closed[i] ? 'closed' : ''}`}
            key={it.title}
            onClick={() => setClosed(c => ({...c, [i]: !c[i]}))}
          >
            <h3>❤️ {it.title}</h3>
            <p className="safe-body">
              <span className="safe-body-in">{it.text}</span>
            </p>
          </button>
        ))}
      </div>
      <button className="btn-primary" onClick={onNext}>Continue ❤</button>
    </section>
  );
}

const foreverLines = [
  "I'm always proud of you, Jaan.",
  "I'm always with you, Jaan.",
  'Jaan, you are my forever.',
  'Home is wherever Jaan is. 💗',
  '— always yours, Jaan,',
  'forever & ever.',
];

export function Finale() {
  return (
    <section className="chapter finale">
      <p className="kicker">THE FOREVER PROMISE</p>
      <div className="forever-lines">
        {foreverLines.map((l, i) => <p key={i}>{l}</p>)}
      </div>
    </section>
  );
}
