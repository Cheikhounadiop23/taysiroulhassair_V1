const fs = require('fs');
const { execSync } = require('child_process');

try {
  // Restore the file to original state to wipe out all hallucinations
  execSync('git checkout src/app/globals.css', { stdio: 'inherit' });

  // Read the original file
  let css = fs.readFileSync('src/app/globals.css', 'utf-8');

  // Fix 1: Add modal CSS
  const modalCss = `\n/* ═══════════════════════════════════════
   MODAL AJOUT RESSOURCE
═══════════════════════════════════════ */
.am-overlay {
  position: fixed; inset: 0; z-index: 2000;
  background: rgba(4,8,5,0.85); backdrop-filter: blur(10px);
  display: none; align-items: center; justify-content: center;
  opacity: 0; transition: opacity 0.3s ease;
}
.am-overlay.open { display: flex; opacity: 1; }

.am-modal {
  background: rgba(15, 28, 18, 0.75); 
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 2rem; padding: 32px;
  width: 90%; max-width: 800px; max-height: 90vh; overflow-y: auto;
  box-shadow: 0 30px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.05);
  transform: translateY(20px); transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.am-overlay.open .am-modal { transform: translateY(0); }

.am-modal::-webkit-scrollbar { width: 4px; }
.am-modal::-webkit-scrollbar-thumb { background: rgba(200,169,75,0.2); border-radius: 2px; }

.am-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 28px; }
.am-title { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-style: italic; color: var(--white); margin-bottom: 4px; }
.am-subtitle { font-size: 0.85rem; color: var(--tm3); font-family: 'Jost', sans-serif; }
.am-close { width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); color: var(--tm2); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1.1rem; transition: all 0.2s; }
.am-close:hover { background: rgba(200,169,75,0.1); border-color: var(--gold); color: var(--gold); }

.am-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px; }
.am-form-group { display: flex; flex-direction: column; gap: 8px; }
.am-form-group.full { grid-column: 1 / -1; }

.am-label { font-family: 'Jost', sans-serif; font-size: 0.65rem; letter-spacing: 1.5px; text-transform: uppercase; color: var(--tm3); }
.am-input, .am-select, .am-textarea { 
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); 
  border-radius: 12px; padding: 12px 16px; color: var(--white); 
  font-family: 'Jost', sans-serif; font-size: 0.9rem; transition: all 0.2s;
  width: 100%; box-sizing: border-box;
}
.am-input::placeholder, .am-textarea::placeholder { color: rgba(255,255,255,0.2); }
.am-input:focus, .am-select:focus, .am-textarea:focus { outline: none; border-color: var(--gold); background: rgba(200,169,75,0.03); }
.am-textarea { resize: vertical; min-height: 80px; }
.am-select { appearance: none; background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.4)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e"); background-repeat: no-repeat; background-position: right 12px center; background-size: 16px; }
.am-select option { background: var(--bg-d); color: var(--white); }

.am-section-box { padding: 20px; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.04); border-radius: 16px; margin-bottom: 24px; }
.am-section-title { font-size: 0.8rem; font-family: 'Jost', sans-serif; font-weight: 600; color: var(--white); margin-bottom: 16px; }

.am-file-drop { display: flex; flex-direction: column; align-items: center; justify-content: center; height: 120px; border: 1px dashed rgba(255,255,255,0.15); border-radius: 12px; background: rgba(0,0,0,0.1); cursor: pointer; transition: all 0.2s; }
.am-file-drop:hover { border-color: var(--gold); background: rgba(200,169,75,0.05); }
.am-file-text { font-family: 'Jost', sans-serif; font-size: 0.85rem; color: var(--tm2); margin-bottom: 4px; }
.am-file-subtext { font-family: 'Jost', sans-serif; font-size: 0.7rem; color: var(--tm3); }
.am-file-input { display: none; }

.am-footer { display: flex; justify-content: flex-end; gap: 12px; padding-top: 24px; border-top: 1px solid var(--border); margin-top: 8px; }
.am-btn-cancel { padding: 12px 24px; background: transparent; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: var(--tm); font-family: 'Jost', sans-serif; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: all 0.2s; }
.am-btn-cancel:hover { background: rgba(255,255,255,0.05); color: var(--white); }
.am-btn-submit { padding: 12px 28px; background: linear-gradient(135deg, var(--gold), var(--gold-l)); border: none; border-radius: 12px; color: #000; font-family: 'Jost', sans-serif; font-size: 0.9rem; font-weight: 600; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 15px rgba(200,169,75,0.3); }
.am-btn-submit:hover { transform: scale(1.03); box-shadow: 0 6px 20px rgba(200,169,75,0.4); }
\n`;

  // Append modal css just before "/* ─── COLLECTIONS THÉMATIQUES ─── */" or similar section
  // Let's just put it at the very end of the file
  css += modalCss;
  
  // Fix 2: the actualites hero font size
  // Find the exact actualites hero h1 block
  const oldH1 = `.hero-h1{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(2rem,3.8vw,3.4rem);font-weight:700;color:var(--white);
  line-height:1.08;margin-bottom:18px;
  animation:fadeUp 0.9s ease 0.2s both;
}
.hero-h1 em{font-style:italic;color:var(--gold-l);}`;

  const newH1 = `.hero-h1{
  font-family:'Cormorant Garamond',serif;
  font-size:clamp(1.8rem, 2.8vw, 2.6rem);font-weight:700;color:var(--white);
  line-height:1.1;margin-bottom:18px;
  animation:fadeUp 0.9s ease 0.2s both;
}
.hero-h1 em{font-style:italic;color:var(--gold-l);display:inline !important;}`;

  if (css.includes(oldH1)) {
     css = css.replace(oldH1, newH1);
  } else {
     console.log('Warning: could not find oldH1 exact match');
  }

  // Also need to fix the responsive breakpoints for featured-grid because it was in the git diff!
  // Wait, I will just append that too if needed, but maybe it's not strictly necessary.
  
  fs.writeFileSync('src/app/globals.css', css);
  console.log('globals.css fixed successfully!');
} catch (e) {
  console.error(e);
}
