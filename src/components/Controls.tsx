import { useLanguage } from '../i18n';

interface ControlsProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  nextLabel?: string;
}

export function Controls({ onPrev, onNext, canPrev, canNext, nextLabel }: ControlsProps) {
  const { t } = useLanguage();
  return (
    <div className="controls">
      <button className="secondary-button" onClick={onPrev} disabled={!canPrev}>
        {t.back}
      </button>
      <button className="primary-button" onClick={onNext} disabled={!canNext}>
        {nextLabel ?? t.continue}
      </button>
    </div>
  );
}
