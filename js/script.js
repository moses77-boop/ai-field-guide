// ---------- Theme ----------
const themeBtn = document.getElementById('themeBtn');
themeBtn.addEventListener('click', () => {
  const r = document.documentElement;
  r.setAttribute('data-theme', r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

// ---------- Data ----------
const history = [
  ['1950','The Turing Test','Alan Turing proposes an "imitation game" as a practical way to ask whether a machine can think — sidestepping the philosophical question in favor of a behavioral one.'],
  ['1956','The Dartmouth Workshop','A summer research project at Dartmouth College coins the term "artificial intelligence" and sets the founding ambition: machines that use language, form abstractions, and improve themselves.'],
  ['1966','ELIZA','Joseph Weizenbaum builds a simple pattern-matching chatbot that mimics a therapist — and is startled by how many people treat it as genuinely understanding them.'],
  ['1980s','Expert Systems Boom','Rule-based systems encoding human expert knowledge are commercialized widely, then fall out of favor as they prove brittle outside narrow domains — a period later called the "AI winter."'],
  ['1997','Deep Blue beats Kasparov','IBM\'s chess computer defeats the reigning world champion, showing that brute-force search plus domain knowledge can outplay top human intuition in a bounded game.'],
  ['2012','Deep Learning\'s Breakout','A neural network called AlexNet dramatically outperforms rivals on an image-recognition benchmark, convincing the field that deep learning — not hand-built rules — was the path forward.'],
  ['2017','The Transformer','A Google paper, "Attention Is All You Need," introduces an architecture that processes sequences in parallel rather than step by step — the design underneath nearly every modern language model.'],
  ['2022–now','Generative AI goes mainstream','Chat-based models capable of writing, coding, and reasoning through open-ended tasks reach hundreds of millions of everyday users, moving AI from research labs into daily workflows.'],
];

const types = [
  { icon:'◐', title:'By capability: Narrow, General, Super', body:`<p><strong>Narrow AI</strong> does one thing — recommend a song, detect spam, translate a sentence. Every AI in real use today is narrow, however broad it feels.</p><p style="margin-top:8px"><strong>General AI (AGI)</strong> is hypothetical: a system that reasons and learns across domains the way a person can. It doesn't exist yet.</p><p style="margin-top:8px"><strong>Superintelligence</strong> is a further hypothetical step beyond human ability — a subject of active debate, not engineering.</p>` },
  { icon:'◈', title:'By design: Reactive, Memory-limited, Theory-of-mind, Self-aware', body:`<ul><li><strong>Reactive machines</strong> react to the current input with no memory — like a chess engine evaluating a board position.</li><li><strong>Limited memory</strong> systems use recent data to inform decisions — self-driving perception, most modern ML.</li><li><strong>Theory of mind</strong> (research stage) would model others' beliefs and intentions.</li><li><strong>Self-aware</strong> AI is speculative — a system with its own consciousness. Not something anyone has built.</li></ul>` },
  { icon:'◇', title:'Machine Learning', body:`<p>Systems that improve at a task by learning patterns from data rather than following hand-written rules. Includes supervised learning (learning from labeled examples), unsupervised learning (finding structure with no labels), and reinforcement learning (learning from reward and penalty).</p>` },
  { icon:'◆', title:'Deep Learning & Neural Networks', body:`<p>A subfield of machine learning using layered networks loosely inspired by neurons. Deep learning is what powers modern image recognition, speech, and language models — it needs large data and compute, and it's the reason AI accelerated sharply after 2012.</p>` },
  { icon:'◉', title:'Natural Language Processing (NLP)', body:`<p>The branch focused on understanding and generating human language — from spell-check to translation to today's conversational assistants. Modern NLP is almost entirely built on the transformer architecture.</p>` },
  { icon:'◎', title:'Computer Vision', body:`<p>Teaching systems to interpret images and video: recognizing faces, reading handwriting, detecting objects on a road. Used in everything from medical imaging to manufacturing quality control.</p>` },
];

const tools = {
  programming: [
    ['Claude Code','Agentic coding in your terminal or editor — reads a whole codebase, plans a change, and executes it across files.','Best for real repos'],
    ['GitHub Copilot','Inline, in-editor suggestions as you type — tightly integrated into VS Code and JetBrains.','Best for autocomplete'],
    ['Cursor','A code editor built around AI pair-programming, with multi-file edits and chat baked into the workflow.','Best for AI-first editing'],
    ['ChatGPT / Claude (chat)','General-purpose chat for debugging, explaining errors, or reasoning through architecture before you write a line.','Best for planning'],
  ],
  education: [
    ['Khanmigo','Khan Academy\'s tutor, built to guide students to an answer via questions rather than hand them one.','Best for guided learning'],
    ['Claude / ChatGPT (study mode)','Ask for explanations at your level, practice problems, or a study plan — genuinely useful as a Socratic partner.','Best for self-study'],
    ['Perplexity','Search-style answers with cited sources — good for research where you need to verify claims.','Best for cited research'],
    ['Duolingo Max','Language learning with AI-generated conversational practice and explanations of mistakes.','Best for languages'],
  ],
  creative: [
    ['Claude / ChatGPT (writing)','Drafting, editing, and brainstorming for essays, scripts, and copy — strongest as a collaborator, weakest as an autopilot.','Best for drafting'],
    ['Midjourney','Image generation known for painterly, art-directed output rather than photorealism.','Best for stylized art'],
    ['ElevenLabs','Realistic voice synthesis and cloning for narration, dubbing, and audio production.','Best for voice'],
    ['Suno','Full song generation from a text prompt, including vocals and instrumentation.','Best for music sketches'],
  ],
  research: [
    ['NotebookLM','Upload your own documents and get answers grounded strictly in that source material.','Best for source grounding'],
    ['Elicit','Searches and summarizes academic papers, extracting findings into structured tables.','Best for literature review'],
    ['Claude (deep research / projects)','Multi-step research across many sources with a synthesized, cited writeup.','Best for broad synthesis'],
    ['Consensus','Search engine for scientific papers that surfaces expert consensus on a question.','Best for scientific claims'],
  ],
};

const glossary = [
  ['Algorithm','A finite set of steps a computer follows to solve a problem or complete a task.'],
  ['Bias','Systematic skew in a model\'s outputs, usually traced back to patterns in its training data.'],
  ['Fine-tuning','Further training an existing model on a narrower dataset to specialize its behavior.'],
  ['Hallucination','A confident but false or fabricated output, produced without the model "knowing" it\'s wrong.'],
  ['Inference','Running a trained model to produce an output, as opposed to training it.'],
  ['Large Language Model (LLM)','A model trained on vast text data to predict and generate language, underlying tools like Claude and ChatGPT.'],
  ['Parameters','The internal numeric values a model learns during training; roughly, a proxy for model size.'],
  ['Prompt','The input text given to a model to elicit a response.'],
  ['Reinforcement Learning from Human Feedback (RLHF)','A training technique that uses human preference ratings to steer a model\'s behavior.'],
  ['Token','A chunk of text (often a word piece) that a language model processes as a single unit.'],
  ['Training data','The dataset a model learns patterns from before it\'s deployed.'],
  ['Transformer','The neural network architecture, introduced in 2017, that underlies nearly all modern language models.'],
];

// ---------- Render: history ----------
const tl = document.getElementById('timeline');
history.forEach(([year, title, body], i) => {
  const li = document.createElement('li'); li.className = 'tl-item';
  const det = document.createElement('details');
  det.innerHTML = `<summary><span class="tl-year">${year}</span><span class="tl-title">${title}</span><span class="chev">›</span></summary><div class="tl-body">${body}</div>`;
  li.appendChild(det); tl.appendChild(li);
});

// ---------- Render: types ----------
const tList = document.getElementById('typesList');
types.forEach(t => {
  const det = document.createElement('details'); det.className = 'acc-group';
  det.innerHTML = `<summary><span class="acc-icon">${t.icon}</span>${t.title}<span class="acc-chev">+</span></summary><div class="acc-body">${t.body}</div>`;
  tList.appendChild(det);
});

// ---------- Render: tabs ----------
const tabDefs = [['programming','Programming'],['education','Learning'],['creative','Creative'],['research','Research']];
const tabsEl = document.getElementById('tabs'); const panelsEl = document.getElementById('tabPanels');
tabDefs.forEach(([key,label], i) => {
  const btn = document.createElement('button'); btn.className = 'tab-btn' + (i===0?' active':''); btn.textContent = label; btn.dataset.key = key;
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.tab-panel').forEach(p=>p.classList.remove('active'));
    btn.classList.add('active'); document.getElementById('panel-'+key).classList.add('active');
  });
  tabsEl.appendChild(btn);

  const panel = document.createElement('div'); panel.className = 'tab-panel' + (i===0?' active':''); panel.id = 'panel-'+key;
  tools[key].forEach(([name, desc, tag]) => {
    panel.innerHTML += `<div class="tool-card"><h3>${name}</h3><p>${desc}</p><span class="tag">${tag}</span></div>`;
  });
  panelsEl.appendChild(panel);
});

// ---------- Render: glossary + filter ----------
const gGrid = document.getElementById('gGrid'); const gEmpty = document.getElementById('gEmpty');
glossary.sort((a,b)=>a[0].localeCompare(b[0])).forEach(([term, def]) => {
  const item = document.createElement('div'); item.className = 'g-item'; item.dataset.term = term.toLowerCase();
  item.innerHTML = `<dt>${term}</dt><dd>${def}</dd>`;
  gGrid.appendChild(item);
});
document.getElementById('gSearch').addEventListener('input', e => {
  const q = e.target.value.toLowerCase(); let visible = 0;
  document.querySelectorAll('.g-item').forEach(el => {
    const match = el.textContent.toLowerCase().includes(q);
    el.style.display = match ? '' : 'none'; if (match) visible++;
  });
  gEmpty.style.display = visible === 0 ? 'block' : 'none';
});