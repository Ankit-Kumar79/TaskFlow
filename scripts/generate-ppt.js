/**
 * TaskFlow — Premium class presentation generator
 * Run: node scripts/generate-ppt.js
 */
import pptxgen from 'pptxgenjs';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.join(__dirname, '..', 'docs', 'TaskFlow_Presentation.pptx');

const pptx = new pptxgen();
pptx.author = 'TaskFlow Project';
pptx.title = 'TaskFlow - Task Management System';
pptx.subject = 'MERN Stack + DevOps';
pptx.layout = 'LAYOUT_16x9';
pptx.theme = { headFontFace: 'Segoe UI', bodyFontFace: 'Segoe UI' };

// Brand palette
const C = {
  brand: '4F46E5',
  brandDark: '312E81',
  brandLight: 'EEF2FF',
  accent: '06B6D4',
  success: '10B981',
  warning: 'F59E0B',
  danger: 'EF4444',
  dark: '0F172A',
  slate: '334155',
  gray: '64748B',
  light: 'F8FAFC',
  white: 'FFFFFF',
};

let slideNum = 0;

function footer(slide) {
  slideNum++;
  slide.addText(`TaskFlow  |  MERN + DevOps  |  ${slideNum}`, {
    x: 0.4,
    y: 5.25,
    w: 9.2,
    h: 0.3,
    fontSize: 9,
    color: C.gray,
    align: 'right',
  });
}

function heroSlide(title, subtitle, tags = []) {
  const slide = pptx.addSlide();
  slide.background = { color: C.dark };

  // Decorative shapes
  slide.addShape(pptx.shapes.OVAL, {
    x: 7.2,
    y: -0.8,
    w: 4,
    h: 4,
    fill: { color: C.brand, transparency: 70 },
  });
  slide.addShape(pptx.shapes.OVAL, {
    x: -1.5,
    y: 3.5,
    w: 3.5,
    h: 3.5,
    fill: { color: C.accent, transparency: 80 },
  });
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 5.1,
    w: '100%',
    h: 0.08,
    fill: { color: C.brand },
  });

  slide.addText('T', {
    x: 0.55,
    y: 0.55,
    w: 0.9,
    h: 0.9,
    fontSize: 28,
    bold: true,
    color: C.white,
    fill: { color: C.brand },
    align: 'center',
    valign: 'middle',
    shape: pptx.shapes.ROUNDED_RECTANGLE,
  });

  slide.addText(title, {
    x: 0.5,
    y: 1.8,
    w: 9,
    h: 1.1,
    fontSize: 44,
    bold: true,
    color: C.white,
    fontFace: 'Segoe UI',
  });
  slide.addText(subtitle, {
    x: 0.5,
    y: 3.0,
    w: 8.5,
    h: 1.2,
    fontSize: 18,
    color: 'CBD5E1',
    lineSpacingMultiple: 1.2,
  });

  tags.forEach((tag, i) => {
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.5 + i * 2.05,
      y: 4.35,
      w: 1.9,
      h: 0.45,
      fill: { color: C.brand, transparency: 40 },
      line: { color: C.accent, width: 1 },
    });
    slide.addText(tag, {
      x: 0.5 + i * 2.05,
      y: 4.35,
      w: 1.9,
      h: 0.45,
      fontSize: 11,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
  });
  footer(slide);
  return slide;
}

function sectionSlide(title, subtitle) {
  const slide = pptx.addSlide();
  slide.background = { color: C.brand };
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: 0.12,
    h: '100%',
    fill: { color: C.accent },
  });
  slide.addText(title, {
    x: 0.7,
    y: 2.1,
    w: 8.5,
    h: 1,
    fontSize: 36,
    bold: true,
    color: C.white,
  });
  slide.addText(subtitle, {
    x: 0.7,
    y: 3.2,
    w: 8,
    h: 0.8,
    fontSize: 16,
    color: C.brandLight,
  });
  footer(slide);
}

function contentHeader(slide, title, accent = C.brand) {
  slide.background = { color: C.light };
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0,
    w: '100%',
    h: 0.95,
    fill: { color: C.white },
  });
  slide.addShape(pptx.shapes.RECTANGLE, {
    x: 0,
    y: 0.95,
    w: '100%',
    h: 0.04,
    fill: { color: accent },
  });
  slide.addText(title, {
    x: 0.5,
    y: 0.22,
    w: 9,
    h: 0.6,
    fontSize: 26,
    bold: true,
    color: C.dark,
  });
}

function statCards(slide, stats) {
  const w = 2.15;
  stats.forEach((s, i) => {
    const x = 0.45 + i * (w + 0.2);
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x,
      y: 1.25,
      w,
      h: 1.55,
      fill: { color: C.white },
      line: { color: 'E2E8F0', width: 1 },
      shadow: { type: 'outer', blur: 4, offset: 2, opacity: 0.15 },
    });
    slide.addText(s.value, {
      x,
      y: 1.4,
      w,
      h: 0.7,
      fontSize: 32,
      bold: true,
      color: s.color || C.brand,
      align: 'center',
    });
    slide.addText(s.label, {
      x,
      y: 2.05,
      w,
      h: 0.5,
      fontSize: 11,
      color: C.gray,
      align: 'center',
    });
  });
}

function featureCards(slide, cards, startY = 1.2) {
  const cols = 2;
  const cardW = 4.35;
  const cardH = 1.35;
  cards.forEach((card, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = 0.45 + col * (cardW + 0.25);
    const y = startY + row * (cardH + 0.2);
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x,
      y,
      w: cardW,
      h: cardH,
      fill: { color: C.white },
      line: { color: card.border || 'E2E8F0', width: 1 },
    });
    slide.addShape(pptx.shapes.RECTANGLE, {
      x,
      y,
      w: 0.08,
      h: cardH,
      fill: { color: card.accent || C.brand },
    });
    slide.addText(card.icon || '●', {
      x: x + 0.2,
      y: y + 0.15,
      w: 0.5,
      h: 0.4,
      fontSize: 18,
      color: card.accent || C.brand,
    });
    slide.addText(card.title, {
      x: x + 0.55,
      y: y + 0.12,
      w: 3.6,
      h: 0.4,
      fontSize: 14,
      bold: true,
      color: C.dark,
    });
    slide.addText(card.desc, {
      x: x + 0.55,
      y: y + 0.52,
      w: 3.6,
      h: 0.75,
      fontSize: 11,
      color: C.gray,
    });
  });
}

function pipelineSlide() {
  const slide = pptx.addSlide();
  contentHeader(slide, 'CI/CD Pipeline — Jenkins');
  const stages = [
    { name: 'Checkout', sub: 'Git pull', color: C.brand },
    { name: 'Install', sub: 'npm deps', color: C.accent },
    { name: 'Test', sub: 'Unit tests', color: C.success },
    { name: 'Build', sub: 'Vite + Docker', color: C.warning },
    { name: 'Deploy', sub: 'compose up', color: C.danger },
  ];
  const boxW = 1.55;
  stages.forEach((s, i) => {
    const x = 0.4 + i * 1.85;
    if (i > 0) {
      slide.addShape(pptx.shapes.LINE, {
        x: x - 0.22,
        y: 2.55,
        w: 0.2,
        h: 0,
        line: { color: C.gray, width: 2, endArrowType: 'triangle' },
      });
    }
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x,
      y: 1.9,
      w: boxW,
      h: 1.3,
      fill: { color: s.color },
    });
    slide.addText(s.name, {
      x,
      y: 2.05,
      w: boxW,
      h: 0.45,
      fontSize: 13,
      bold: true,
      color: C.white,
      align: 'center',
    });
    slide.addText(s.sub, {
      x,
      y: 2.5,
      w: boxW,
      h: 0.4,
      fontSize: 9,
      color: C.brandLight,
      align: 'center',
    });
  });
  slide.addText('Automated on every push to main  →  Build once, deploy anywhere', {
    x: 0.5,
    y: 3.5,
    w: 9,
    h: 0.5,
    fontSize: 14,
    italic: true,
    color: C.slate,
    align: 'center',
  });
  featureCards(
    slide,
    [
      { icon: '✓', title: 'Zero manual deploy', desc: 'Pipeline handles build & test', accent: C.success },
      { icon: '✓', title: 'Docker images', desc: 'Reproducible environments', accent: C.brand },
      { icon: '✓', title: 'GitHub integration', desc: 'Webhook triggers Jenkins', accent: C.accent },
      { icon: '✓', title: 'Rollback ready', desc: 'Tagged images per build', accent: C.warning },
    ],
    4.0
  );
  slide.addNotes('Explain each stage briefly. Emphasize DevOps grade.');
  footer(slide);
}

function architectureSlide() {
  const slide = pptx.addSlide();
  contentHeader(slide, 'System Architecture');

  const layers = [
    { label: 'Client Layer', items: 'React + Vite + Tailwind\nAxios | React Router', y: 1.15, color: C.brand },
    { label: 'API Layer', items: 'Node.js + Express (MVC)\nJWT | Validation | REST', y: 2.35, color: C.accent },
    { label: 'Data Layer', items: 'MongoDB + Mongoose\nusers | tasks collections', y: 3.55, color: C.success },
    { label: 'DevOps Layer', items: 'Docker | Jenkins | Prometheus', y: 4.75, color: C.warning },
  ];

  layers.forEach((layer) => {
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.45,
      y: layer.y,
      w: 2.2,
      h: 0.95,
      fill: { color: layer.color },
    });
    slide.addText(layer.label, {
      x: 0.45,
      y: layer.y + 0.1,
      w: 2.2,
      h: 0.75,
      fontSize: 12,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 2.85,
      y: layer.y,
      w: 6.6,
      h: 0.95,
      fill: { color: C.white },
      line: { color: 'E2E8F0', width: 1 },
    });
    slide.addText(layer.items, {
      x: 3.0,
      y: layer.y + 0.08,
      w: 6.3,
      h: 0.8,
      fontSize: 12,
      color: C.slate,
      valign: 'middle',
    });
    if (layer.y < 4.75) {
      slide.addText('▼', {
        x: 1.35,
        y: layer.y + 0.95,
        w: 0.4,
        h: 0.35,
        fontSize: 14,
        color: C.gray,
        align: 'center',
      });
    }
  });

  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 7.8,
    y: 1.15,
    w: 1.85,
    h: 3.35,
    fill: { color: C.brandLight },
    line: { color: C.brand, width: 1, dashType: 'dash' },
  });
  slide.addText('HTTP\nREST\n+ JWT', {
    x: 7.8,
    y: 2.0,
    w: 1.85,
    h: 1.5,
    fontSize: 11,
    bold: true,
    color: C.brand,
    align: 'center',
    valign: 'middle',
  });
  footer(slide);
}

function techStackSlide() {
  const slide = pptx.addSlide();
  contentHeader(slide, 'Technology Stack');

  const stacks = [
    { cat: 'Frontend', color: C.brand, techs: ['React 18', 'Vite', 'Tailwind', 'Axios', 'Router'] },
    { cat: 'Backend', color: C.accent, techs: ['Node 20', 'Express', 'JWT', 'bcrypt', 'Mongoose'] },
    { cat: 'Database', color: C.success, techs: ['MongoDB 7', 'Schemas', 'Indexes', 'Aggregation'] },
    { cat: 'DevOps', color: C.warning, techs: ['Docker', 'Compose', 'Jenkins', 'Prometheus'] },
  ];

  stacks.forEach((stack, row) => {
    const y = 1.15 + row * 1.05;
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.45,
      y,
      w: 1.6,
      h: 0.75,
      fill: { color: stack.color },
    });
    slide.addText(stack.cat, {
      x: 0.45,
      y,
      w: 1.6,
      h: 0.75,
      fontSize: 12,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
    stack.techs.forEach((tech, i) => {
      slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
        x: 2.2 + i * 1.55,
        y: y + 0.1,
        w: 1.4,
        h: 0.55,
        fill: { color: C.white },
        line: { color: stack.color, width: 1 },
      });
      slide.addText(tech, {
        x: 2.2 + i * 1.55,
        y: y + 0.1,
        w: 1.4,
        h: 0.55,
        fontSize: 11,
        bold: true,
        color: C.dark,
        align: 'center',
        valign: 'middle',
      });
    });
  });

  slide.addText('Industry-standard stack used in startups & enterprise web apps', {
    x: 0.5,
    y: 5.0,
    w: 9,
    h: 0.4,
    fontSize: 12,
    italic: true,
    color: C.gray,
    align: 'center',
  });
  footer(slide);
}

function apiTableSlide() {
  const slide = pptx.addSlide();
  contentHeader(slide, 'REST API Endpoints');

  const rows = [
    [
      { text: 'Method', options: { fill: { color: C.brand }, color: C.white, bold: true } },
      { text: 'Endpoint', options: { fill: { color: C.brand }, color: C.white, bold: true } },
      { text: 'Description', options: { fill: { color: C.brand }, color: C.white, bold: true } },
      { text: 'Auth', options: { fill: { color: C.brand }, color: C.white, bold: true } },
    ],
    ['POST', '/api/auth/register', 'Create account', 'Public'],
    ['POST', '/api/auth/login', 'Get JWT token', 'Public'],
    ['GET', '/api/tasks', 'List + search + paginate', 'JWT'],
    ['POST', '/api/tasks', 'Create task', 'JWT'],
    ['PUT', '/api/tasks/:id', 'Update task', 'JWT'],
    ['DELETE', '/api/tasks/:id', 'Delete task', 'JWT'],
    ['GET', '/api/admin/users', 'Manage users', 'Admin'],
  ];

  slide.addTable(rows, {
    x: 0.4,
    y: 1.15,
    w: 9.2,
    colW: [0.9, 2.8, 3.5, 1.0],
    fontSize: 11,
    border: { pt: 0.5, color: 'E2E8F0' },
    align: 'left',
    valign: 'middle',
  });
  footer(slide);
}

function demoSlide() {
  const slide = pptx.addSlide();
  slide.background = { color: C.dark };
  slide.addText('LIVE DEMO', {
    x: 0.5,
    y: 0.5,
    w: 9,
    h: 0.7,
    fontSize: 14,
    bold: true,
    color: C.accent,
    charSpacing: 4,
  });
  slide.addText('Follow These Steps', {
    x: 0.5,
    y: 1.0,
    w: 9,
    h: 0.8,
    fontSize: 32,
    bold: true,
    color: C.white,
  });

  const steps = [
    { n: '01', text: 'Open http://localhost:5173' },
    { n: '02', text: 'Login: admin@taskflow.com / admin123' },
    { n: '03', text: 'Dashboard → show statistics cards' },
    { n: '04', text: 'Tasks → Create, Search, Filter, Edit, Delete' },
    { n: '05', text: 'Admin Panel → Users list & system stats' },
    { n: '06', text: 'Logout → show JWT session ends' },
  ];

  steps.forEach((s, i) => {
    const y = 1.95 + i * 0.55;
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x: 0.5,
      y,
      w: 0.55,
      h: 0.45,
      fill: { color: C.brand },
    });
    slide.addText(s.n, {
      x: 0.5,
      y,
      w: 0.55,
      h: 0.45,
      fontSize: 12,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
    slide.addText(s.text, {
      x: 1.2,
      y,
      w: 8,
      h: 0.45,
      fontSize: 15,
      color: 'E2E8F0',
      valign: 'middle',
    });
  });
  slide.addNotes('This is your main demo slide. Practice timing: ~4 minutes.');
  footer(slide);
}

// ═══════════════════════════════════════════════════════════
// BUILD PRESENTATION
// ═══════════════════════════════════════════════════════════

heroSlide('TaskFlow', 'Enterprise-Style Task Management Platform', [
  'MERN Stack',
  'JWT Auth',
  'Docker',
  'Jenkins CI/CD',
]);

heroSlide(
  'Presented By',
  '[Your Name]  |  [Roll Number]\n[Department]  |  [College Name]\nGuide: [Professor Name]',
  ['2025–26', 'DevOps Project', 'Full Stack']
);

sectionSlide('01', 'Introduction & Problem Statement');

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'The Problem We Solve');
  featureCards(slide, [
    {
      icon: '📋',
      title: 'Scattered Tasks',
      desc: 'Notes, chats, paper — no single source of truth',
      accent: C.danger,
    },
    {
      icon: '⏱',
      title: 'No Visibility',
      desc: 'Hard to track pending vs completed work',
      accent: C.warning,
    },
    {
      icon: '👥',
      title: 'No Role Control',
      desc: 'Teams need user vs admin separation',
      accent: C.brand,
    },
    {
      icon: '🔒',
      title: 'Security Gaps',
      desc: 'Plain apps lack proper authentication',
      accent: C.accent,
    },
  ]);
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.45,
    y: 4.15,
    w: 9.1,
    h: 0.75,
    fill: { color: C.brand },
  });
  slide.addText('✦  Solution: TaskFlow — Secure, centralized, full-stack task platform with DevOps pipeline', {
    x: 0.55,
    y: 4.28,
    w: 8.9,
    h: 0.5,
    fontSize: 14,
    bold: true,
    color: C.white,
    align: 'center',
  });
  footer(slide);
}

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'Project Highlights at a Glance');
  statCards(slide, [
    { value: '15+', label: 'API Endpoints', color: C.brand },
    { value: '4', label: 'Core Modules', color: C.accent },
    { value: '3', label: 'User Roles Flow', color: C.success },
    { value: '6', label: 'CI/CD Stages', color: C.warning },
  ]);
  featureCards(
    slide,
    [
      { title: 'Authentication', desc: 'JWT + bcrypt + protected routes', accent: C.brand },
      { title: 'Task Management', desc: 'CRUD, search, filter, pagination', accent: C.success },
      { title: 'Admin Dashboard', desc: 'Users, stats, role-based access', accent: C.warning },
      { title: 'DevOps Ready', desc: 'Docker + Jenkins + monitoring', accent: C.accent },
    ],
    3.0
  );
  footer(slide);
}

sectionSlide('02', 'Technology & Architecture');

techStackSlide();
architectureSlide();

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'Authentication & Security Flow');
  const steps = [
    'Register / Login',
    'bcrypt hash',
    'JWT issued',
    'Bearer token',
    'Middleware',
    'Access granted',
  ];
  steps.forEach((step, i) => {
    const x = 0.35 + i * 1.58;
    slide.addShape(pptx.shapes.OVAL, {
      x: x + 0.35,
      y: 1.5,
      w: 0.95,
      h: 0.95,
      fill: { color: i % 2 === 0 ? C.brand : C.accent },
    });
    slide.addText(String(i + 1), {
      x: x + 0.35,
      y: 1.5,
      w: 0.95,
      h: 0.95,
      fontSize: 18,
      bold: true,
      color: C.white,
      align: 'center',
      valign: 'middle',
    });
    slide.addText(step, {
      x: x,
      y: 2.55,
      w: 1.55,
      h: 0.6,
      fontSize: 10,
      bold: true,
      color: C.slate,
      align: 'center',
    });
    if (i < steps.length - 1) {
      slide.addShape(pptx.shapes.LINE, {
        x: x + 1.35,
        y: 1.95,
        w: 0.35,
        h: 0,
        line: { color: C.gray, width: 2, endArrowType: 'triangle' },
      });
    }
  });
  slide.addText('Industry-standard security: passwords never stored in plain text; stateless JWT sessions', {
    x: 0.5,
    y: 3.4,
    w: 9,
    h: 0.5,
    fontSize: 13,
    color: C.gray,
    align: 'center',
  });
  footer(slide);
}

sectionSlide('03', 'Features & API');

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'User vs Admin — Role Comparison');
  slide.addTable(
    [
      [
        { text: 'Feature', options: { fill: { color: C.dark }, color: C.white, bold: true } },
        { text: 'Regular User', options: { fill: { color: C.brand }, color: C.white, bold: true } },
        { text: 'Administrator', options: { fill: { color: C.warning }, color: C.white, bold: true } },
      ],
      ['Dashboard stats', 'Own tasks only', 'System-wide view'],
      ['Task CRUD', '✓ Own tasks', '✓ All tasks'],
      ['Search & Filter', '✓', '✓'],
      ['User management', '✗', '✓ View & delete'],
      ['Admin panel', '✗ Hidden', '✓ Full access'],
    ],
    { x: 0.5, y: 1.2, w: 9, colW: [2.5, 3.25, 3.25], fontSize: 12, border: { pt: 0.5, color: 'E2E8F0' } }
  );
  footer(slide);
}

apiTableSlide();

sectionSlide('04', 'DevOps & Deployment');

pipelineSlide();

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'Docker Multi-Container Setup');
  const containers = [
    { name: 'frontend', port: ':3000', tech: 'Nginx + React build', color: C.brand },
    { name: 'backend', port: ':5000', tech: 'Node.js Express', color: C.accent },
    { name: 'mongodb', port: ':27017', tech: 'MongoDB 7', color: C.success },
  ];
  containers.forEach((c, i) => {
    const x = 0.55 + i * 3.05;
    slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
      x,
      y: 1.4,
      w: 2.75,
      h: 2.2,
      fill: { color: C.white },
      line: { color: c.color, width: 2 },
      shadow: { type: 'outer', blur: 6, opacity: 0.12 },
    });
    slide.addText(c.name.toUpperCase(), {
      x,
      y: 1.55,
      w: 2.75,
      h: 0.5,
      fontSize: 16,
      bold: true,
      color: c.color,
      align: 'center',
    });
    slide.addText(c.tech, {
      x,
      y: 2.1,
      w: 2.75,
      h: 0.6,
      fontSize: 11,
      color: C.gray,
      align: 'center',
    });
    slide.addText(c.port, {
      x,
      y: 2.85,
      w: 2.75,
      h: 0.45,
      fontSize: 14,
      bold: true,
      color: C.dark,
      align: 'center',
    });
  });
  slide.addText('One command: docker compose up -d --build', {
    x: 0.5,
    y: 4.0,
    w: 9,
    h: 0.5,
    fontSize: 16,
    bold: true,
    color: C.brand,
    align: 'center',
  });
  footer(slide);
}

sectionSlide('05', 'Live Demo');

demoSlide();

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'Results & Learning Outcomes');
  featureCards(slide, [
    { icon: '✓', title: 'Full MERN proficiency', desc: 'End-to-end web application delivery', accent: C.brand },
    { icon: '✓', title: 'Security awareness', desc: 'JWT, hashing, RBAC implemented', accent: C.success },
    { icon: '✓', title: 'DevOps practices', desc: 'Containerization & CI/CD automation', accent: C.accent },
    { icon: '✓', title: 'Production mindset', desc: 'MVC, validation, error handling', accent: C.warning },
  ]);
  footer(slide);
}

{
  const slide = pptx.addSlide();
  contentHeader(slide, 'Future Scope');
  const items = [
    'Kubernetes orchestration',
    'Email OTP verification',
    'Real-time notifications (WebSocket)',
    'Mobile app (React Native)',
    'Advanced analytics dashboard',
  ];
  slide.addText(
    items.map((t) => ({ text: t, options: { fontSize: 16, color: C.slate, bullet: { code: '25B8' } } })),
    { x: 0.6, y: 1.3, w: 5, h: 4 }
  );
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 5.8,
    y: 1.5,
    w: 3.7,
    h: 3.2,
    fill: { color: C.brandLight },
    line: { color: C.brand, width: 1 },
  });
  slide.addText('Scalable\nRoadmap', {
    x: 5.8,
    y: 2.2,
    w: 3.7,
    h: 1.5,
    fontSize: 28,
    bold: true,
    color: C.brand,
    align: 'center',
  });
  footer(slide);
}

{
  const slide = pptx.addSlide();
  slide.background = { color: C.brand };
  slide.addShape(pptx.shapes.OVAL, {
    x: 3,
    y: 0.5,
    w: 4,
    h: 4,
    fill: { color: C.white, transparency: 90 },
  });
  slide.addText('Thank You', {
    x: 0.5,
    y: 1.8,
    w: 9,
    h: 1,
    fontSize: 48,
    bold: true,
    color: C.white,
    align: 'center',
  });
  slide.addText('Questions & Answers', {
    x: 0.5,
    y: 2.9,
    w: 9,
    h: 0.6,
    fontSize: 22,
    color: C.brandLight,
    align: 'center',
  });
  slide.addText('Demo: http://localhost:5173  |  admin@taskflow.com / admin123', {
    x: 0.5,
    y: 4.2,
    w: 9,
    h: 0.5,
    fontSize: 14,
    color: C.white,
    align: 'center',
  });
  footer(slide);
}

await pptx.writeFile({ fileName: outPath });
console.log('✓ Premium presentation saved:', outPath);
console.log('  Slides:', slideNum);
