// Certificate ChromaGrid Integration
(function() {
  const CERTIFICATE_CHROMA_ITEMS = [
    {
      id: 'render-rush',
      image: 'assets/certificates/kalam-render-rush-first-place.png',
      title: 'RENDER RUSH — SECOND PLACE',
      badge: '12–14 MARCH 2026 / 2ND PLACE',
      subtitle: 'Kalam 2026 · Sri Shakthi Institute',
      accent: '#ff8a4c',
      aspectRatio: '16 / 11'
    },
    {
      id: 'hacksprint-26',
      image: 'assets/certificates/hacksprint-2026.png',
      title: 'HACKSPRINT ’26',
      badge: '22–23 JULY 2026 / 24 HOURS',
      subtitle: 'Artificial Intelligence Research Lab',
      accent: '#3fb8ff',
      aspectRatio: '16 / 11'
    },
    {
      id: 'ibm-bob-2',
      image: 'assets/certificates/ibm-bob-2-hackathon.png',
      title: 'IBM BOB 2.0 HACKATHON',
      badge: '25–27 SEPTEMBER 2026 / COMPLETION',
      subtitle: 'IBM & Build On Belief · Agentic AI',
      accent: '#a98bff',
      aspectRatio: '16 / 11'
    },
    {
      id: 'hack-in-hills',
      image: 'assets/certificates/hack-in-hills-top-500.png',
      title: 'HACK IN HILLS BUILDER PASS',
      badge: '2026 / TOP 500 BUILDER',
      subtitle: 'Round 1 Qualified · SafeBox AI',
      accent: '#ffd23f',
      aspectRatio: '16 / 11'
    },
    {
      id: 'hackday-1',
      image: 'assets/certificates/hackday-1.png',
      title: 'HACKDAY 1.0',
      badge: '20 SEPTEMBER 2026 / 8 HOURS',
      subtitle: 'DecodeP · Unstop & GO',
      accent: '#ff5a36',
      aspectRatio: '16 / 11'
    },
    {
      id: 'promptwars',
      image: 'assets/certificates/promptwars-gdg-cit.png',
      title: 'PROMPTWARS × GDG CIT',
      badge: '26 SEPTEMBER 2026 / AI PROTOTYPE',
      subtitle: 'Google Developer Groups · Antigravity',
      accent: '#7cc4ff',
      aspectRatio: '16 / 11'
    },
    {
      id: 'hackerrank-orchestrate-sep',
      image: 'assets/certificates/hackerrank-orchestrate-rank-1134.png',
      title: 'HACKERRANK ORCHESTRATE (SEP)',
      badge: 'SEPTEMBER 2026 / RANK #1,134',
      subtitle: 'Final Rank #1,134 · 3,062 Devs',
      accent: '#00ea64',
      aspectRatio: '16 / 11'
    },
    {
      id: 'hackerrank-orchestrate',
      image: 'assets/certificates/hackerrank-orchestrate-rank-2010.png',
      title: 'HACKERRANK ORCHESTRATE (OCT)',
      badge: 'OCTOBER 2026 / RANK #2,010',
      subtitle: 'Final Rank #2,010 · 4,094 Devs',
      accent: '#20e3b2',
      aspectRatio: '16 / 11'
    },
    {
      id: 'hackerrank-orchestrate-dec',
      image: 'assets/certificates/hackerrank-orchestrate-rank-281.jpg',
      title: 'HACKERRANK ORCHESTRATE (DEC)',
      badge: 'DECEMBER 2026 / RANK #281',
      subtitle: 'Final Rank #281 · 4,459 Devs',
      accent: '#00ea64',
      aspectRatio: '16 / 11'
    },
    {
      id: 'edvyro-internship',
      image: 'assets/certificates/edvyro-full-stack-internship.jpg',
      title: 'EDVYRO — FULL STACK INTERNSHIP',
      badge: '21 NOV – 6 DEC 2026 / COMPLETION',
      subtitle: '5-Task Virtual Internship · Full Stack',
      accent: '#3b82f6',
      aspectRatio: '16 / 11'
    },
    {
      id: 'thiranex-internship',
      image: 'assets/certificates/thiranex-full-stack-internship.jpg',
      title: 'THIRANEX — FULL STACK INTERNSHIP',
      badge: '12 NOV – 11 DEC 2026 / ACHIEVEMENT',
      subtitle: 'Full Stack Development Internship',
      accent: '#1d4ed8',
      aspectRatio: '16 / 11'
    },
    {
      id: 'simplilearn-genai-literacy',
      image: 'assets/certificates/simplilearn-skillquest-genai-literacy.jpg',
      title: 'SKILLQUEST — GENAI LITERACY',
      badge: '9 DECEMBER 2026 / CERT 90470973',
      subtitle: 'Simplilearn SkillUp · Verified Assessment',
      accent: '#f59e0b',
      aspectRatio: '16 / 11'
    },
    {
      id: 'langchain-essentials',
      image: 'assets/certificates/langchain-essentials-python.png',
      title: 'LANGCHAIN ESSENTIALS — PYTHON',
      badge: '4 DECEMBER 2026 / ID ZZKIMP7OOE',
      subtitle: 'LangChain Academy · Course Completed',
      accent: '#10b981',
      aspectRatio: '16 / 11'
    },
    {
      id: 'frontend-react',
      image: 'assets/certificates/hackerrank-frontend-react.png',
      title: 'FRONTEND DEVELOPER — REACT',
      badge: '17 OCTOBER 2026 / ROLE CERT',
      subtitle: 'HackerRank Verified Skill Certification',
      accent: '#00d8ff',
      aspectRatio: '16 / 11'
    },
    {
      id: 'twineval-ijrti',
      image: 'assets/certificates/ijrti-publication.png',
      title: 'TWINEVAL AI — IJRTI',
      badge: 'OCTOBER 2026 / PUBLICATION',
      subtitle: 'Paper ID IJRTI2610875 · AI Evaluation',
      accent: '#ff7eb6',
      aspectRatio: '16 / 11'
    },
    {
      id: 'nptel-cloud',
      image: 'assets/certificates/nptel-cloud-computing-elite.png',
      title: 'NPTEL CLOUD COMPUTING',
      badge: 'JULY–OCTOBER 2026 / ELITE (69%)',
      subtitle: 'IIT Kharagpur · 12-Week Course',
      accent: '#ffb27a',
      aspectRatio: '16 / 11'
    },
    {
      id: 'gemini-quiz-war',
      image: 'assets/certificates/gemini-quiz-war.png',
      title: 'GEMINI QUIZ WAR',
      badge: '2026 / PARTICIPATION',
      subtitle: 'DecodeP × Unstop Gemini Challenge',
      accent: '#9d72ff',
      aspectRatio: '16 / 11'
    },
    {
      id: 'nasa-space-apps',
      image: 'assets/certificates/nasa-space-apps-galactic-problem-solver.png',
      title: 'NASA SPACE APPS CHALLENGE',
      badge: '14–15 NOVEMBER 2026 / SOLVER',
      subtitle: 'Galactic Problem Solver Recognition',
      accent: '#4facfe',
      aspectRatio: '16 / 11'
    },
    {
      id: 'google-game-on',
      image: 'assets/certificates/google-game-on-gemini.png',
      title: 'GOOGLE — GAME ON',
      badge: '22 NOVEMBER 2026 / PRODUCT TRIAL',
      subtitle: 'Google Student Ambassador Program',
      accent: '#4285f4',
      aspectRatio: '16 / 11'
    },
    {
      id: 'naukri-campus-ai',
      image: 'assets/certificates/naukri-campus-ai-prompt-learning-journey.png',
      title: 'NAUKRI CAMPUS — AI PROMPT',
      badge: '28 NOVEMBER 2026 / CERTIFIED',
      subtitle: 'Naukri Campus · AI Prompt Journey',
      accent: '#0a66c2',
      aspectRatio: '16 / 11'
    },
    {
      id: 'simplilearn-genai-studio',
      image: 'assets/certificates/google-cloud-generative-ai-studio-simplilearn.png',
      title: 'GOOGLE CLOUD — GENAI STUDIO',
      badge: '29 NOVEMBER 2026 / COURSE',
      subtitle: 'Simplilearn SkillUP · Google Cloud',
      accent: '#ea4335',
      aspectRatio: '16 / 11'
    }
  ];

  function initCertificatesChromaGrid() {
    const mount = document.getElementById('chroma-grid-mount');
    if (!mount || !window.createChromaGrid) return;

    window.createChromaGrid(mount, {
      items: CERTIFICATE_CHROMA_ITEMS,
      columns: 3,
      minCardWidth: 280,
      gap: 20,
      radius: 340,
      softness: 0.65,
      damping: 0.42,
      fadeOut: 0.6,
      grayscale: 0,
      dim: 0,
      glow: 0.8,
      borderGlow: 1,
      reveal: 'spotlight',
      aspectRatio: '16 / 11',
      cardRadius: 18,
      showInfo: true,
      frame: false,
      theme: 'dark',
      onItemClick: (item, index, e) => {
        if (e) e.preventDefault();
        if (window.openCertificateDetails) {
          window.openCertificateDetails(item.id);
        } else {
          window.location.hash = item.id;
        }
      }
    });

    // Hash navigation focus support
    function checkHashFocus() {
      if (!location.hash) return;
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.add('is-focused');
          setTimeout(() => el.classList.remove('is-focused'), 3000);
        }, 200);
      }
    }

    window.addEventListener('hashchange', checkHashFocus);
    checkHashFocus();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCertificatesChromaGrid);
  } else {
    initCertificatesChromaGrid();
  }
})();
