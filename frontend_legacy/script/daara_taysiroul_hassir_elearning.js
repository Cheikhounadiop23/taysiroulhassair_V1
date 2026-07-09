function dTab(id,btn){
  document.querySelectorAll('.d-tab').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.d-panel').forEach(p=>p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('tab-'+id).classList.add('active');
}

function answerQ(el,type){
  // Désactiver tous les boutons
  document.querySelectorAll('.qcm-opt').forEach(o=>{
    o.style.pointerEvents='none';
    if(o.dataset.answered) return;
  });
  el.classList.add(type);
  const fb = document.getElementById('qcm-fb');
  if(type==='correct'){
    fb.style.display='block';
    fb.style.background='rgba(74,222,128,0.07)';
    fb.style.borderColor='rgba(74,222,128,0.28)';
    fb.style.color='rgba(74,222,128,0.85)';
    fb.innerHTML='✓ <strong>Correct !</strong> Le Lam solaire subit l\'Ikhfa Shamsi — il est absorbé par la lettre suivante et on prononce uniquement la lettre suivante avec une légère nasalisation.';
  } else {
    fb.style.display='block';
    fb.style.background='rgba(255,80,80,0.05)';
    fb.style.borderColor='rgba(255,80,80,0.2)';
    fb.style.color='rgba(255,130,130,0.8)';
    fb.innerHTML='✗ <strong>Pas tout à fait.</strong> La bonne réponse est <strong>B — Ikhfa Shamsi</strong>. Le Lam solaire est absorbé par la lettre solaire suivante. Revoyez la leçon sur les lettres solaires et lunaires.';
    // Montrer la bonne réponse
    document.querySelectorAll('.qcm-opt')[1].classList.add('correct');
  }
}
