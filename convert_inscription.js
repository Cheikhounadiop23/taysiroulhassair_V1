const fs = require('fs');
const path = require('path');

const htmlFile = 'frontend_legacy/daara_taysiroul_hassir_inscription.html';
const cssFile = 'frontend_legacy/style/daara_taysiroul_hassir_inscription.css';
const globalsCssPath = 'frontend/src/app/globals.css';

// 1. Read HTML
let html = fs.readFileSync(htmlFile, 'utf8');

// Extract body content between </nav> and <script
const navEnd = html.indexOf('</nav>');
const scriptStart = html.indexOf('<script src="script/');
let mainContent = html.substring(navEnd + 6, scriptStart).trim();

// Add missing success overlay if it's there
mainContent = mainContent.replace(/<div class="success-overlay"[^>]*>[\s\S]*?<\/div>\s*<\/div>/, (match) => match);

// Remove footer if it is inside
if (mainContent.includes('<footer')) {
    mainContent = mainContent.substring(0, mainContent.indexOf('<footer'));
}

// 2. Convert HTML to JSX
let jsxContent = mainContent
    .replace(/class="/g, 'className="')
    .replace(/for="/g, 'htmlFor="')
    .replace(/<br>/g, '<br />')
    .replace(/<hr>/g, '<hr />')
    .replace(/<img([^>]*[^/])>/g, '<img$1 />')
    .replace(/<input([^>]*[^/])>/g, '<input$1 />')
    // SVG and specific attributes
    .replace(/stroke-width="/g, 'strokeWidth="')
    .replace(/stroke-linecap="/g, 'strokeLinecap="')
    .replace(/stroke-linejoin="/g, 'strokeLinejoin="')
    .replace(/stroke-dasharray="/g, 'strokeDasharray="')
    .replace(/stroke-dashoffset="/g, 'strokeDashoffset="')
    .replace(/fill-rule="/g, 'fillRule="')
    .replace(/clip-rule="/g, 'clipRule="')
    .replace(/viewBox="/g, 'viewBox="')
    .replace(/rows="(\d+)"/g, 'rows={$1}')
    // Fix inline styles
    .replace(/style="([^"]*)"/g, (match, styleString) => {
        const styleObj = {};
        styleString.split(';').forEach(rule => {
            if (!rule.trim()) return;
            const [key, value] = rule.split(':');
            if (key && value) {
                const camelKey = key.trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
                styleObj[camelKey] = value.trim();
            }
        });
        return `style={${JSON.stringify(styleObj)}}`;
    });

// Replace remaining unclosed tags (like <rect>, <path>, <circle> without closing slash)
jsxContent = jsxContent.replace(/<(rect|path|circle|polygon|line|polyline)([^>]*[^\/])>/g, '<$1$2 />');

// 3. Create page.tsx
const pageTsx = `"use client";

import Link from 'next/link';
import { useEffect } from 'react';

export default function InscriptionPage() {
  useEffect(() => {
    // Basic interaction script translation
    const inputs = document.querySelectorAll('.f-input, .f-select');
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
      
      // Check initial values
      if (input.value) {
        input.parentElement.classList.add('focused');
      }
    });

    // Custom Select logic
    const customSelects = document.querySelectorAll('.custom-select');
    customSelects.forEach(select => {
      const trigger = select.querySelector('.select-trigger');
      const options = select.querySelectorAll('.select-option');
      const realInput = document.getElementById(select.dataset.target);
      const textSpan = trigger.querySelector('span');

      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.custom-select').forEach(s => {
          if (s !== select) s.classList.remove('open');
        });
        select.classList.toggle('open');
      });

      options.forEach(opt => {
        opt.addEventListener('click', () => {
          const val = opt.dataset.value;
          const text = opt.textContent;
          realInput.value = val;
          textSpan.textContent = text;
          textSpan.style.color = '#E8E4DD';
          select.classList.remove('open');
          
          options.forEach(o => o.classList.remove('selected'));
          opt.classList.add('selected');
        });
      });
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('.custom-select').forEach(s => s.classList.remove('open'));
    });

    // Step logic
    const steps = document.querySelectorAll('.form-step');
    const trackers = document.querySelectorAll('.step');
    const btnNext = document.getElementById('btn-next');
    const btnPrev = document.getElementById('btn-prev');
    const btnSubmit = document.getElementById('btn-submit');
    const formActions = document.querySelector('.form-actions');
    const formPanel = document.getElementById('form-panel');
    const leftPanel = document.getElementById('left-panel');
    let currentStep = 1;

    function updateSteps() {
      steps.forEach(s => s.classList.remove('active'));
      document.getElementById('step-' + currentStep).classList.add('active');
      
      trackers.forEach(t => {
        const s = parseInt(t.dataset.step);
        t.classList.remove('active', 'completed');
        if (s === currentStep) t.classList.add('active');
        if (s < currentStep) t.classList.add('completed');
      });

      if (currentStep === 1) {
        btnPrev.style.display = 'none';
        btnNext.style.display = 'flex';
        btnSubmit.style.display = 'none';
      } else if (currentStep === 3) {
        btnPrev.style.display = 'flex';
        btnNext.style.display = 'none';
        btnSubmit.style.display = 'flex';
      } else {
        btnPrev.style.display = 'flex';
        btnNext.style.display = 'flex';
        btnSubmit.style.display = 'none';
      }
    }

    if(btnNext) {
      btnNext.addEventListener('click', () => {
        if (currentStep < 3) {
          currentStep++;
          updateSteps();
        }
      });
    }

    if(btnPrev) {
      btnPrev.addEventListener('click', () => {
        if (currentStep > 1) {
          currentStep--;
          updateSteps();
        }
      });
    }

    if(btnSubmit) {
      btnSubmit.addEventListener('click', () => {
        formActions.style.opacity = '0';
        setTimeout(() => formActions.style.display = 'none', 300);
        formPanel.classList.add('submitting');
        leftPanel.classList.add('submitting');
        setTimeout(() => {
          document.getElementById('success-overlay').classList.add('active');
        }, 800);
      });
    }

  }, []);

  return (
    <div className="page-inscription">
      ${jsxContent}
    </div>
  );
}
`;

// 4. Create layout.tsx
const layoutTsx = `import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inscription - Daara Taysiroul Hassir',
  description: 'Inscrivez-vous à nos programmes.',
};

export default function InscriptionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
`;

// 5. Read CSS and append
let css = fs.readFileSync(cssFile, 'utf8');

// Filter body, header, nav, footer
css = css.replace(/body\s*{[^}]*}/g, '');
css = css.replace(/header\s*{[^}]*}/g, '');
css = css.replace(/nav\s*{[^}]*}/g, '');
css = css.replace(/footer\s*{[^}]*}/g, '');

const finalCss = `\n/* =========================================\n   INSCRIPTION PAGE STYLES\n   ========================================= */\n.page-inscription {\n${css}\n}\n`;

let globalsCss = fs.readFileSync(globalsCssPath, 'utf8');
if (!globalsCss.includes('INSCRIPTION PAGE STYLES')) {
    globalsCss += finalCss;
    fs.writeFileSync(globalsCssPath, globalsCss);
}

// 6. Write files
fs.mkdirSync('frontend/src/app/inscription', { recursive: true });
fs.writeFileSync('frontend/src/app/inscription/page.tsx', pageTsx);
fs.writeFileSync('frontend/src/app/inscription/layout.tsx', layoutTsx);

console.log('Inscription page successfully converted!');
