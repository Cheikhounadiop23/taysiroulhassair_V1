import Reveal from '../Reveal';
import AnimatedCounter from '../AnimatedCounter';

export default function StatsSection() {
  return (
    <div className="stats-band">
      <div className="stats-row">
        <Reveal className="stat-block">
          <AnimatedCounter target={3200} className="sb-num" />
          <span className="sb-lbl">Étudiants actifs</span>
          <span className="sb-ar">طُلَّاب</span>
        </Reveal>
        <Reveal className="stat-block" delayClass="reveal-delay-1">
          <AnimatedCounter target={8} className="sb-num" />
          <span className="sb-lbl">Campus à Dakar</span>
          <span className="sb-ar">حَرَم</span>
        </Reveal>
        <Reveal className="stat-block" delayClass="reveal-delay-2">
          <AnimatedCounter target={48} className="sb-num" />
          <span className="sb-lbl">Enseignants experts</span>
          <span className="sb-ar">أَسَاتِذَة</span>
        </Reveal>
        <Reveal className="stat-block" delayClass="reveal-delay-3">
          <span className="sb-num">95%</span>
          <span className="sb-lbl">Insertion professionnelle</span>
          <span className="sb-ar">تَوظِيف</span>
        </Reveal>
        <Reveal className="stat-block" delayClass="reveal-delay-4">
          <AnimatedCounter target={18} className="sb-num" />
          <span className="sb-lbl">Nationalités</span>
          <span className="sb-ar">جِنسِيَّات</span>
        </Reveal>
      </div>
    </div>
  );
}
