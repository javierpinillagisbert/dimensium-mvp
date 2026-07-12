import type { SceneMeta } from '../types/scene';
import { DimensiumLogo } from './DimensiumLogo';
import { useLanguage } from '../i18n';

interface CertificateDrawerProps {
  scenes: SceneMeta[];
  isOpen: boolean;
  completedSceneIds: Set<string>;
  onClose: () => void;
}

export function CertificateDrawer({ scenes, isOpen, completedSceneIds, onClose }: CertificateDrawerProps) {
  const { t, coreInsights } = useLanguage();
  const learningScenes = scenes.filter((scene) => scene.id !== 'welcome');
  const completedCount = learningScenes.filter((scene) => completedSceneIds.has(scene.id)).length;
  const progress = Math.round((completedCount / learningScenes.length) * 100);
  const isUnlocked = progress >= 70;

  const certificateText = `${t.certificateTextTitle}\n${t.certificateTextProgress}: ${completedCount}/${learningScenes.length} ${t.missions} (${progress}%).\n${t.coreInsightsTitle}:\n- ${coreInsights.join('\n- ')}`;

  const copyCertificate = async () => {
    try {
      await navigator.clipboard.writeText(certificateText);
    } catch {
      // Silent fallback: clipboard may be blocked in some browsers.
    }
  };

  return (
    <aside className={`certificate-drawer ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
      <div className="certificate-drawer__backdrop" onClick={onClose} />
      <div className="certificate-drawer__panel" role="dialog" aria-modal="true" aria-label={t.visualCertificate}>
        <div className="map-drawer__header">
          <div>
            <p className="eyebrow">{t.visualCertificate}</p>
            <h2>{isUnlocked ? t.intuitionUnlocked : t.keepCompleting}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label={t.closeCertificate}>×</button>
        </div>

        <section className={`certificate-card ${isUnlocked ? 'is-unlocked' : ''}`}>
          <div className="certificate-card__brand" aria-hidden="true"><DimensiumLogo variant="compact" /></div>
          <div className="certificate-card__orbit" aria-hidden="true"><span /><span /><span /></div>
          <p className="certificate-card__label">Dimensium v2.2</p>
          <h3>{isUnlocked ? t.dimensionalExplorer : t.certificatePreparing}</h3>
          <p className="certificate-card__progress">{completedCount}/{learningScenes.length} {t.missions} · {progress}%</p>
          <div className="certificate-meter"><span style={{ width: `${progress}%` }} /></div>
          <p className="certificate-card__copy">
            {isUnlocked ? t.unlockedCertificateCopy : t.lockedCertificateCopy}
          </p>
          <div className="certificate-insights">
            {coreInsights.map((insight) => <span key={insight}>{insight}</span>)}
          </div>
        </section>

        <div className="certificate-actions">
          <button className="primary-button" onClick={copyCertificate}>{t.copySummary}</button>
          <button className="secondary-button" onClick={() => window.print()}>{t.printPdf}</button>
        </div>
      </div>
    </aside>
  );
}
