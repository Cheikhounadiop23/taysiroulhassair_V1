// Repères confirmés, sans statistiques d'effectifs ou de résultats.
import Reveal from '../Reveal';
export default function StatsSection() {
  return <div className="stats-band"><div className="stats-row">
    <Reveal className="stat-block"><span className="sb-num">4</span><span className="sb-lbl">Sections de formation</span></Reveal>
    <Reveal className="stat-block"><span className="sb-num">3 ans</span><span className="sb-lbl">Primaire accéléré</span></Reveal>
    <Reveal className="stat-block"><span className="sb-num">6 ans</span><span className="sb-lbl">Primaire normal</span></Reveal>
  </div></div>;
}
