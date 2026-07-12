import { useMemo, useState } from "react";
import { getScenes } from "./data/scenes";
import { ProgressPath } from "./components/ProgressPath";
import { Controls } from "./components/Controls";
import { MapDrawer } from "./components/MapDrawer";
import { GlossaryDrawer } from "./components/GlossaryDrawer";
import { SummaryDrawer } from "./components/SummaryDrawer";
import { GuideDrawer } from "./components/GuideDrawer";
import { CertificateDrawer } from "./components/CertificateDrawer";
import { MissionPanel } from "./components/MissionPanel";
import { PointerAura } from "./components/PointerAura";
import { ConceptLadder } from "./components/ConceptLadder";
import { WelcomeScene } from "./components/scenes/WelcomeScene";
import { PointLineScene } from "./components/scenes/PointLineScene";
import { PlaneScene } from "./components/scenes/PlaneScene";
import { SpaceScene } from "./components/scenes/SpaceScene";
import { TimeScene } from "./components/scenes/TimeScene";
import { FlatlandScene } from "./components/scenes/FlatlandScene";
import { ShadowsScene } from "./components/scenes/ShadowsScene";
import { Beyond4DScene } from "./components/scenes/Beyond4DScene";
import { CompactScene } from "./components/scenes/CompactScene";
import { StringBraneScene } from "./components/scenes/StringBraneScene";
import { RigorLabScene } from "./components/scenes/RigorLabScene";
import { ElevenScene } from "./components/scenes/ElevenScene";
import { ScientificIntegrityScene } from "./components/scenes/ScientificIntegrityScene";
import { TouchLabScene } from "./components/scenes/TouchLabScene";
import { FreeLabScene } from "./components/scenes/FreeLabScene";
import {
  CosmicBackground,
  getCosmicMoodForScene,
  type CosmicIntensity,
} from "./components/CosmicBackground";
import { DimensiumLogo } from "./components/DimensiumLogo";
import { I18nProvider, type Language, ui } from "./i18n";

function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [completedSceneIds, setCompletedSceneIds] = useState<Set<string>>(
    new Set(),
  );
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isMissionHidden, setIsMissionHidden] = useState(false);
  const [isLanguageQaVisible, setIsLanguageQaVisible] = useState(false);
  const [isHeaderMenuOpen, setIsHeaderMenuOpen] = useState(false);
  const [cosmicIntensity, setCosmicIntensity] =
    useState<CosmicIntensity>("realistic");
  const [language, setLanguage] = useState<Language>("es");
  const scenes = useMemo(() => getScenes(language), [language]);
  const t = ui[language];
  const activeScene = scenes[activeIndex];
  const labStartIndex = Math.max(
    1,
    scenes.findIndex((scene) => scene.id === "free-lab"),
  );
  const isLabMode = activeIndex >= labStartIndex && activeScene.id !== "eleven";
  const cosmicMood = getCosmicMoodForScene(activeScene.id);

  const goNext = () =>
    setActiveIndex((index) => Math.min(index + 1, scenes.length - 1));
  const goPrev = () => setActiveIndex((index) => Math.max(index - 1, 0));

  const markActiveComplete = () => {
    if (activeScene.id === "welcome") return;
    setCompletedSceneIds((current) => new Set(current).add(activeScene.id));
  };

  const completedCount = scenes.filter(
    (scene) => scene.id !== "welcome" && completedSceneIds.has(scene.id),
  ).length;

  const renderedScene = useMemo(() => {
    switch (activeScene.id) {
      case "welcome":
        return (
          <WelcomeScene
            meta={activeScene}
            onStart={() => {
              setIsFocusMode(false);
              setIsMissionHidden(false);
              setActiveIndex(1);
            }}
            onOpenLab={() => {
              setIsFocusMode(true);
              setIsMissionHidden(false);
              setActiveIndex(labStartIndex);
            }}
            onOpenTeacher={() => {
              setIsFocusMode(false);
              setIsMissionHidden(false);
              setActiveIndex(1);
              setIsGuideOpen(true);
            }}
          />
        );
      case "point-line":
        return <PointLineScene meta={activeScene} />;
      case "plane":
        return <PlaneScene meta={activeScene} />;
      case "space":
        return <SpaceScene meta={activeScene} />;
      case "time":
        return <TimeScene meta={activeScene} />;
      case "beyond-4d":
        return <Beyond4DScene meta={activeScene} />;
      case "flatland":
        return <FlatlandScene meta={activeScene} />;
      case "shadows":
        return <ShadowsScene meta={activeScene} />;
      case "touch-lab":
        return <TouchLabScene meta={activeScene} />;
      case "free-lab":
        return <FreeLabScene meta={activeScene} />;
      case "compact":
        return <CompactScene meta={activeScene} />;
      case "string-brane":
        return <StringBraneScene meta={activeScene} />;
      case "rigor-lab":
        return <RigorLabScene meta={activeScene} />;
      case "eleven":
        return <ElevenScene meta={activeScene} />;
      case "scientific-integrity":
        return <ScientificIntegrityScene meta={activeScene} />;
      default:
        return null;
    }
  }, [activeScene, language]);

  return (
    <I18nProvider value={{ language, setLanguage }}>
      <div className={`app ${isFocusMode ? "is-focus-mode" : ""}`}>
        <CosmicBackground
          intensity={cosmicIntensity}
          mood={cosmicMood}
          focusMode={isFocusMode}
        />
        <PointerAura />
        <ConceptLadder
          scenes={scenes}
          activeIndex={activeIndex}
          onJump={setActiveIndex}
        />
        <header className="app-header">
          <div
            className="brand brand--premium"
            onClick={() => setActiveIndex(0)}
            role="button"
            tabIndex={0}
          >
            <DimensiumLogo variant="header" />
          </div>
          <div className="header-actions header-actions--simple">
            <div
              className="experience-mode-switch"
              aria-label={t.chooseExperienceMode}
            >
              <button
                className={!isLabMode ? "is-selected" : ""}
                onClick={() => setActiveIndex(1)}
              >
                {t.learn}
              </button>
              <button
                className={isLabMode ? "is-selected" : ""}
                onClick={() => setActiveIndex(labStartIndex)}
              >
                {t.lab}
              </button>
            </div>
            <label
              className="cosmic-intensity-control language-control language-control--essential"
              aria-label={t.chooseLanguage}
            >
              <span>{t.language}</span>
              <select
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value as Language)
                }
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </label>
            <button
              className="ghost-button ghost-button--primary-simple"
              onClick={() => setIsGuideOpen(true)}
            >
              {t.guide}
            </button>
            <button
              className="ghost-button ghost-button--menu"
              onClick={() => setIsHeaderMenuOpen((current) => !current)}
              aria-expanded={isHeaderMenuOpen}
            >
              {isHeaderMenuOpen ? t.close : t.more}
            </button>
            {isHeaderMenuOpen && (
              <div className="top-tools-popover" role="menu" aria-label={t.toolsMenu}>
                <button className="ghost-button ghost-button--start" onClick={() => { setActiveIndex(0); setIsHeaderMenuOpen(false); }}>
                  {t.startHere}
                </button>
                <button className="ghost-button" onClick={() => { setIsMapOpen(true); setIsHeaderMenuOpen(false); }}>
                  {t.map}
                </button>
                <button className="ghost-button" onClick={() => { setIsGlossaryOpen(true); setIsHeaderMenuOpen(false); }}>
                  {t.glossary}
                </button>
                <button className="ghost-button" onClick={() => { setIsSummaryOpen(true); setIsHeaderMenuOpen(false); }}>
                  {t.summary}
                </button>
                <button className="ghost-button" onClick={() => { setIsCertificateOpen(true); setIsHeaderMenuOpen(false); }}>
                  {t.certificate}
                </button>
                <button className="ghost-button" onClick={() => setIsFocusMode((current) => !current)}>
                  {isFocusMode ? t.focusOff : t.focusOn}
                </button>
                <button className="ghost-button" onClick={() => setIsLanguageQaVisible((current) => !current)}>
                  {t.languageQa}
                </button>
                <label className="cosmic-intensity-control" aria-label={t.chooseCosmicEnvironment}>
                  <span>{t.environment}</span>
                  <select
                    value={cosmicIntensity}
                    onChange={(event) =>
                      setCosmicIntensity(event.target.value as CosmicIntensity)
                    }
                  >
                    <option value="minimal">{t.minimal}</option>
                    <option value="realistic">{t.realistic}</option>
                    <option value="epic">{t.epic}</option>
                  </select>
                </label>
                <ProgressPath scenes={scenes} activeIndex={activeIndex} onJump={setActiveIndex} />
              </div>
            )}
          </div>
        </header>

        <div key={activeScene.id} className="scene-transition-wrap">
          <div className="cinematic-kicker" aria-hidden="true">
            <span>{activeScene.kicker}</span>
            <strong>{activeScene.title}</strong>
          </div>
          {renderedScene}
        </div>

        <MissionPanel
          scene={activeScene}
          sceneIndex={activeIndex}
          totalScenes={scenes.length}
          isCompleted={completedSceneIds.has(activeScene.id)}
          completedCount={completedCount}
          isHidden={isMissionHidden}
          onHide={() => setIsMissionHidden(true)}
          onShow={() => setIsMissionHidden(false)}
          onComplete={markActiveComplete}
        />

        {isLanguageQaVisible && (
          <aside className="language-qa-panel" aria-live="polite">
            <span>{t.languageQa}</span>
            <strong>{t.qaPassed}</strong>
            <p>{t.qaDescription}</p>
            <code>{language.toUpperCase()} · {activeScene.id}</code>
          </aside>
        )}

        {activeIndex > 0 && (
          <Controls
            onPrev={goPrev}
            onNext={() => {
              markActiveComplete();
              goNext();
            }}
            canPrev={activeIndex > 0}
            canNext={activeIndex < scenes.length - 1}
            nextLabel={activeIndex === scenes.length - 1 ? t.final : t.continue}
          />
        )}

        <MapDrawer
          isOpen={isMapOpen}
          scenes={scenes}
          activeIndex={activeIndex}
          onClose={() => setIsMapOpen(false)}
          onJump={setActiveIndex}
        />
        <GlossaryDrawer
          isOpen={isGlossaryOpen}
          onClose={() => setIsGlossaryOpen(false)}
        />
        <SummaryDrawer
          scenes={scenes}
          isOpen={isSummaryOpen}
          completedSceneIds={completedSceneIds}
          onClose={() => setIsSummaryOpen(false)}
          onJump={setActiveIndex}
        />
        <CertificateDrawer
          scenes={scenes}
          isOpen={isCertificateOpen}
          completedSceneIds={completedSceneIds}
          onClose={() => setIsCertificateOpen(false)}
        />
        <GuideDrawer
          isOpen={isGuideOpen}
          activeScene={activeScene}
          onClose={() => setIsGuideOpen(false)}
        />
      </div>
    </I18nProvider>
  );
}

export default App;
