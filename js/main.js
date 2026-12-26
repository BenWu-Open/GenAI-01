/**
 * Ben Wu (吳笨) - Personal Web App & Research Profile
 * Lightweight vanilla JavaScript - compatible with all modern desktop and mobile browsers.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initActiveNavSpy();
  initResearchFilters();
  initResearchModal();
});

/* --------------------------------------------------------------------------
   1. Theme Management (Default is Light Mode)
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  // Default to 'light' mode explicitly
  const currentTheme = localStorage.getItem('theme') || 'light';
  applyTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const nextTheme = activeTheme === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  const sunIcon = themeToggle.querySelector('.icon-sun');
  const moonIcon = themeToggle.querySelector('.icon-moon');

  if (theme === 'dark') {
    if (sunIcon) sunIcon.style.display = 'block';
    if (moonIcon) moonIcon.style.display = 'none';
    themeToggle.setAttribute('aria-label', 'Switch to light mode');
  } else {
    if (sunIcon) sunIcon.style.display = 'none';
    if (moonIcon) moonIcon.style.display = 'block';
    themeToggle.setAttribute('aria-label', 'Switch to dark mode');
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Drawer Navigation
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (!menuBtn || !drawer) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      closeMobileDrawer();
    } else {
      openMobileDrawer();
    }
  });

  // Close when clicking backdrop
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) {
      closeMobileDrawer();
    }
  });

  // Close when tapping any link
  const links = drawer.querySelectorAll('a');
  links.forEach(link => {
    link.addEventListener('click', closeMobileDrawer);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeMobileDrawer();
    }
  });
}

function openMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const menuBtn = document.getElementById('mobile-menu-btn');
  if (!drawer || !menuBtn) return;
  drawer.classList.add('open');
  menuBtn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const menuBtn = document.getElementById('mobile-menu-btn');
  if (!drawer || !menuBtn) return;
  drawer.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* --------------------------------------------------------------------------
   3. Active Navigation Scroll Spy
   -------------------------------------------------------------------------- */
function initActiveNavSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    rootMargin: '-20% 0px -70% 0px'
  });

  sections.forEach(sec => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   4. Research & CGU Section Card Filtering (Scoped per Section)
   -------------------------------------------------------------------------- */
function initResearchFilters() {
  const filterBars = document.querySelectorAll('.filter-bar');
  if (!filterBars.length) return;

  filterBars.forEach(bar => {
    const section = bar.closest('section') || document;
    const filterBtns = bar.querySelectorAll('.filter-btn');
    const cards = section.querySelectorAll('.research-card');
    if (!filterBtns.length || !cards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        cards.forEach(card => {
          const category = card.getAttribute('data-category') || '';
          if (filterValue === 'all' || category === filterValue || category.includes(filterValue)) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            }, 10);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 200);
          }
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Modal Viewer for Research Details
   -------------------------------------------------------------------------- */
const researchDetailsData = {
  'res-robotics': {
    title: 'AI for Robotics: Perception, SLAM & Autonomous Systems',
    category: 'Autonomous Systems & Robotics',
    content: `
      <p><strong>Focus:</strong> Bridging deep reinforcement learning, sensor fusion, and spatial perception to enable robust decision-making in robotic systems operating in dynamic real-world environments.</p>
      <br>
      <h4>Key Areas of Exploration</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>Sim-to-Real Transfer:</strong> Policy learning in simulated environments (Isaac Sim, Gazebo) transferred onto physical robotic agents.</li>
        <li><strong>Visual SLAM & Spatial AI:</strong> Real-time 3D scene representation, point-cloud understanding, and LiDAR-visual odometry.</li>
        <li><strong>Motion Planning:</strong> Trajectory optimization and collision avoidance through deep predictive models and control theory.</li>
      </ul>
      <h4>Technologies & Frameworks</h4>
      <p>ROS 2, PyTorch, Isaac Gym, OpenCV, C++, Python, Gazebo, Navigation2.</p>
    `,
    tags: ['Robotics', 'Reinforcement Learning', 'Visual SLAM', 'ROS 2', 'Sensor Fusion']
  },
  'res-cybersecurity': {
    title: 'Cybersecurity: AI-Driven Defense & Adversarial Robustness',
    category: 'Information Security & Trustworthy AI',
    content: `
      <p><strong>Focus:</strong> Investigating machine learning applications in network intrusion detection, automated threat analysis, and fortifying AI models against adversarial evasion and poisoning attacks.</p>
      <br>
      <h4>Key Areas of Exploration</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>Adversarial Machine Learning:</strong> Evaluating model vulnerability to perturbation attacks and developing robust defense mechanisms.</li>
        <li><strong>Anomaly & Intrusion Detection:</strong> Unsupervised deep learning pipelines for analyzing encrypted network packet flows and zero-day vulnerabilities.</li>
        <li><strong>Automated Vulnerability Assessment:</strong> Leveraging LLMs and static analysis heuristics for detecting software vulnerability patterns.</li>
      </ul>
      <h4>Technologies & Frameworks</h4>
      <p>PyTorch, Scikit-learn, Wireshark, Zeek, Adversarial Robustness Toolbox (ART), Python.</p>
    `,
    tags: ['Cybersecurity', 'Adversarial ML', 'Intrusion Detection', 'Threat Intelligence', 'Network Security']
  },
  'res-medical': {
    title: 'Medical Image Analysis: Deep Learning for Clinical Diagnostics',
    category: 'Biomedical Imaging & Healthcare AI',
    content: `
      <p><strong>Focus:</strong> Developing computer vision architectures for high-precision segmentation, lesion detection, and pathological classification across medical imaging modalities (MRI, CT, X-ray, Ultrasound).</p>
      <br>
      <h4>Key Areas of Exploration</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>Anatomical Segmentation:</strong> Developing Transformer-based and U-Net variants for volumetric 3D organ and tumor boundary delineation.</li>
        <li><strong>Weakly-Supervised & Self-Supervised Learning:</strong> Leveraging unannotated radiological datasets with contrastive self-supervised representations to mitigate labeling bottlenecks.</li>
        <li><strong>Model Interpretability & Uncertainty:</strong> Implementing attention maps (Grad-CAM) and Bayesian uncertainty estimation to provide clinician-interpretable confidence metrics.</li>
      </ul>
      <h4>Technologies & Frameworks</h4>
      <p>MONAI, PyTorch, SimpleITK, torchvision, 3D Slicer, CUDA, Medical Segmentation Decathlon.</p>
    `,
    tags: ['Medical Imaging', 'Computer Vision', 'MONAI', 'Image Segmentation', 'Explainable AI']
  },
  'cgu-qsm': {
    title: 'Simultaneous Brain Iron & α-Synuclein Detection via Subvoxel QSM MRI',
    category: 'CGU 2026-Fall · Read & Presented',
    content: `
      <p><strong>Paper Studied:</strong> Li et al., <em>Radiology</em> 2026; 318(2):e251189 (Shanghai Jiao Tong University, Zhejiang University, and Chinese Academy of Sciences).</p>
      <br>
      <h4>Why It Matters</h4>
      <p>Early Parkinson disease (PD) and Multiple System Atrophy (MSA) share overlapping motor symptoms, yet no routine clinical MRI marker directly quantifies &alpha;-synuclein (&alpha;-Syn) aggregates. Standard bulk QSM fails because strongly paramagnetic iron masks diamagnetic &alpha;-Syn inside the same voxel.</p>
      <br>
      <h4>Key Highlights Presented</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>APART-QSM Physics:</strong> Combines 3D multi-echo gradient-echo (mGRE) phase shifts (&Delta;f &prop; &chi;<sub>para</sub> + &chi;<sub>dia</sub>) and signal decay (R2' &prop; |&chi;<sub>para</sub>| + |&chi;<sub>dia</sub>|) to iteratively separate paramagnetic iron from diamagnetic &alpha;-Syn at 3.0-T.</li>
        <li><strong>End-to-End Validation:</strong> Confirmed intrinsic &alpha;-Syn diamagnetism (&minus;0.0569 ppm) in 3T agarose phantoms and matched 9.4T mouse brain &chi;<sub>dia</sub> maps against P-129 immunofluorescence histology.</li>
        <li><strong>Clinical Results (n = 273):</strong> Across 107 PD, 62 MSA, and 104 healthy controls, combining &chi;<sub>para</sub> and &chi;<sub>dia</sub> differentiated PD from MSA with <strong>0.96 AUC</strong> (vs. 0.84 for bulk QSM) and tracked motor (UPDRS-III) and autonomic (SCOPA-AUT) severity.</li>
        <li><strong>Critical Appraisal:</strong> Discussed myelin diamagnetism confounds, estimating R2 from R2* under 3T SAR limits, and 3T vs. 7T field-strength trade-offs.</li>
      </ul>
    `,
    tags: ['APART-QSM', 'Subvoxel QSM', '3T mGRE', 'Synucleinopathies', 'PD vs. MSA']
  },
  'cgu-mrx': {
    title: 'Multiplexed Magnetic Resonance Imaging (MRx)',
    category: 'CGU 2026-Fall · Read & Presented',
    content: `
      <p><strong>Topic Presented:</strong> Simultaneous whole-brain multiparametric mapping via wideband excitation, variable-density sparse sampling, and physics-informed subspace learning.</p>
      <br>
      <h4>Core Technical Framework</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>21 Biomarkers in 14 Minutes:</strong> Simultaneously maps structural, physiological, and molecular biomarkers (NAA, Cr, Cho, mIn, Glu, GABA, Lac, OEF, DBV, QSM, MWF, T1, T2, T2*, PD, and more) in a single clinical scan.</li>
        <li><strong>Pulse Sequence &amp; Sampling:</strong> Integrates 7.25 kHz wideband RF excitation, echo-planar spatiospectral readouts, T2-preparation, VFA, J-resolved encoding, and 160 ms real-time motion/B0 navigators with 388&times; undersampled relaxometry frames.</li>
        <li><strong>Union-of-Subspaces + AI Priors:</strong> Combines partial separability subspace models, VESPA quantum-mechanical spectral priors, generative diffusion spatial priors, and a conditioned Schr&ouml;dinger bridge diffusion model for 2 mm &rarr; 1 mm super-resolution.</li>
        <li><strong>Clinical Breakthroughs:</strong> Distinguished Grade II vs. Grade III oligodendroglioma (+58.8% Choline, +84.3% Lactate) where FLAIR fails, separated active vs. chronic MS lesions (+210% Lactate) without contrast agents, and identified pre-lesion trajectories.</li>
      </ul>
    `,
    tags: ['MRx', 'Subspace Learning', 'Sparse Sampling', 'Diffusion Super-Resolution', 'Brain Tumors & MS']
  },
  'cgu-quantum': {
    title: 'The Math of Cryptography: Classical Trapdoors to Quantum Attacks',
    category: 'CGU 2026-Fall · Read & Presented',
    content: `
      <p><strong>Topic Presented:</strong> A hands-on mathematical breakdown of RSA asymmetric encryption, Shor's quantum period-finding attack, and post-quantum defenses deployed in modern TLS 1.3.</p>
      <br>
      <h4>Key Concepts Covered</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>Classical Trapdoor (RSA-15):</strong> Walked step-by-step through public/private key generation (N = 15, e = 3, d = 11), modular encryption (C = M<sup>e</sup> mod N), and decryption (M = C<sup>d</sup> mod N) to illustrate why factoring large moduli underpins HTTPS, blockchain, and digital certificates.</li>
        <li><strong>Shor's Quantum Attack:</strong> Reformulated factoring into period-finding over f(x) = a<sup>x</sup> mod N. Using a = 7 and N = 15, quantum superposition evaluates the sequence while the Inverse Quantum Fourier Transform (IQFT) amplifies period r = 4, recovering primes 3 and 5 via Euclid's GCD and exposing private key d = 11.</li>
        <li><strong>Modern Defense (TLS 1.3):</strong> Reviewed hybrid post-quantum key exchange (<code>X25519MLKEM768</code>), pairing classical elliptic-curve Diffie-Hellman (<code>X25519</code>) with NIST's lattice-based Key Encapsulation Mechanism (<code>ML-KEM-768</code>) to protect traffic against Shor's algorithm.</li>
      </ul>
    `,
    tags: ['RSA-15', 'Shor\'s Algorithm', 'IQFT', 'X25519MLKEM768', 'Post-Quantum Cryptography']
  },
  'cgu-whatsup': {
    title: 'What\'s UP! 長庚大小事 — Multilingual Campus AI Assistant on LINE',
    category: 'CGU 2026-Fall · Created by Team 03',
    content: `
      <a href="created/whatsup.png" target="_blank" rel="noopener noreferrer" class="modal-poster-preview" title="Open full poster image">
        <img src="created/whatsup.png" alt="What's UP! 長庚大小事 Poster" />
      </a>
      <p><strong>Team 03 (CGU Generative AI, Fall 2026):</strong> Myron 黃婷琰 (Team Leader), Maxwell 李冠穎 (Technical Lead), and Randy 吳笨 (LINE Platform Research &amp; Core Bot Prototype).</p>
      <br>
      <h4>What We Built</h4>
      <p>International students at Chang Gung University face campus rules scattered across dozens of Chinese-only office pages and PDFs. <strong>What's UP!</strong> is a LINE chatbot that answers questions in the student's own language (Vietnamese, Indonesian, English, Chinese, and more), cites official sources, and refuses to hallucinate.</p>
      <br>
      <h4>Core Architecture &amp; Technical Innovations</h4>
      <ul style="padding-left:1.25rem; margin-top:0.5rem; margin-bottom:1rem; line-height:1.65;">
        <li><strong>Fresh Official Knowledge Base:</strong> Nightly scheduled crawler across 107 official CGU sources (469 documents, 2,370 searchable passages) with PDF extraction, Gemma 4 image OCR, SHA-256 change tracking, and bilingual annotation.</li>
        <li><strong>Training-Free Hybrid Retrieval (RRF):</strong> Rewrites queries into Chinese &amp; English with a campus glossary, runs parallel BM25 (<code>jieba</code>) + multilingual <code>bge-m3</code> vector searches, and fuses rankings via Reciprocal Rank Fusion (~7 s median response time).</li>
        <li><strong>Multi-Agent Gap-Filling Loop:</strong> When evidence is below threshold (&tau; = 0.45), the bot abstains honestly, opens a ticket, and dispatches tool-using research agents and 4 domain specialists (visa, money, housing, academic) with an evaluator&ndash;optimizer critique loop.</li>
        <li><strong>LLM-as-a-Judge &amp; Safety:</strong> A separate model (<code>Gemma 4 26B</code>) grades <code>gpt-oss-120b</code> drafts; high-risk topics (visa, tuition, scholarships, graduation) require human staff review in the Gradio Admin Console, and wellbeing messages trigger a private, zero-storage counseling referral.</li>
      </ul>
      <h4>My Role (Randy 吳笨)</h4>
      <p>Conducted LINE Messaging API research, contributed the initial web crawler and core LINE bot codebase, authored the project proposal and storyboard presentation, and co-presented at the final poster exhibition.</p>
      <div class="modal-links-row">
        <a href="created/whatsup.png" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open Full Poster</a>
      </div>
    `,
    tags: ['LINE Messaging API', 'Hybrid RAG + RRF', 'Multi-Agent', 'LLM-as-a-Judge', 'bge-m3', 'FastAPI', 'Chroma & SQLite']
  }
};

function initResearchModal() {
  const modalBackdrop = document.getElementById('research-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-title');
  const modalCategory = document.getElementById('modal-category');
  const modalBody = document.getElementById('modal-body');
  const modalTags = document.getElementById('modal-tags');
  if (!modalBackdrop) return;

  const triggers = document.querySelectorAll('[data-research-id]');
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const id = trigger.getAttribute('data-research-id');
      const data = researchDetailsData[id];
      if (data) {
        modalTitle.textContent = data.title;
        modalCategory.textContent = data.category;
        modalBody.innerHTML = data.content;
        
        modalTags.innerHTML = '';
        data.tags.forEach(t => {
          const span = document.createElement('span');
          span.className = 'research-tag';
          span.textContent = t;
          modalTags.appendChild(span);
        });

        modalBackdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

