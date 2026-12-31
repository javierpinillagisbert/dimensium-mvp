import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { I18nProvider, type Language } from './i18n';
import { getScenes } from './data/scenes';
import type { SceneMeta } from './types/scene';
import { DimensiumMark } from './components/DimensiumLogo';
import { HomePortal } from './museum/HomePortal';
import { chapters, checks, copy, getChapter, getHref, key, labIds, lessonIds, parseRoute, titleById } from './museum/content';
import type { Area, Route } from './museum/content';
import { terms } from './components/GlossaryDrawer';

const scenes = {
 'point-line': lazy(()=>import('./components/scenes/PointLineScene').then(m=>({default:m.PointLineScene}))),
 plane: lazy(()=>import('./components/scenes/PlaneScene').then(m=>({default:m.PlaneScene}))),
 space: lazy(()=>import('./components/scenes/SpaceScene').then(m=>({default:m.SpaceScene}))),
 flatland: lazy(()=>import('./components/scenes/FlatlandScene').then(m=>({default:m.FlatlandScene}))),
 shadows: lazy(()=>import('./components/scenes/ShadowsScene').then(m=>({default:m.ShadowsScene}))),
 time: lazy(()=>import('./components/scenes/TimeScene').then(m=>({default:m.TimeScene}))),
 compact: lazy(()=>import('./components/scenes/CompactScene').then(m=>({default:m.CompactScene}))),
 'beyond-4d': lazy(()=>import('./components/scenes/Beyond4DScene').then(m=>({default:m.Beyond4DScene}))),
 'string-brane': lazy(()=>import('./components/scenes/StringBraneScene').then(m=>({default:m.StringBraneScene}))),
 eleven: lazy(()=>import('./components/scenes/ElevenScene').then(m=>({default:m.ElevenScene}))),
 'rigor-lab': lazy(()=>import('./components/scenes/RigorLabScene').then(m=>({default:m.RigorLabScene}))),
 'scientific-integrity': lazy(()=>import('./components/scenes/ScientificIntegrityScene').then(m=>({default:m.ScientificIntegrityScene}))),
 'touch-lab': lazy(()=>import('./components/scenes/TouchLabScene').then(m=>({default:m.TouchLabScene}))),
 'free-lab': lazy(()=>import('./components/scenes/FreeLabScene').then(m=>({default:m.FreeLabScene}))),
};
const ShapeWorkshop = lazy(()=>import('./workshop/ShapeWorkshop'));
type Saved = { language:Language; lastLesson?:string; checked:string[] };
function readSaved():Saved {
 try {
  const x = JSON.parse(localStorage.getItem(key)||'null');
  if(x) return {language:x.language==='en'?'en':'es',lastLesson:lessonIds.includes(x.lastLesson)?x.lastLesson:undefined,checked:Array.isArray(x.checked)?[...new Set<string>(x.checked.filter((v:unknown)=>typeof v==='string'&&lessonIds.includes(v)))]:[]};
 } catch { /* Local progress is optional. */ }
 return {language:'es',checked:[]};
}
function Symbol({name,className=''}:{name:string;className?:string}){
 const paths:Record<string,ReactNode>={
  space:<><path d="M7 5l9-4 9 5v13l-9 5-9-5z"/><path d="M7 5l9 5 9-4M16 10v14M3 19h4"/></>,
  slice:<><circle cx="16" cy="12" r="9"/><path d="M2 12h28M8 23h16"/><ellipse cx="16" cy="12" rx="9" ry="3" strokeDasharray="2 2"/></>,
  time:<><circle cx="16" cy="13" r="11"/><path d="M16 5v8l5 4M3 27h26"/></>,
  extra:<><path d="M3 8l13-6 13 6v16l-13 6-13-6zM9 12l7-3 7 3v9l-7 3-7-3zM3 8l6 4m20-4-6 4M3 24l6-3m20 3-6-3"/></>,
  rigor:<><path d="M16 2l12 5v8c0 6-6 11-12 15C10 26 4 21 4 15V7z"/><path d="m10 15 4 4 8-8"/></>,
  check:<path d="m7 16 6 6 13-13"/>,
  arrow:<path d="M5 16h21m-7-7 7 7-7 7"/>,
  book:<><path d="M5 5h9c2 0 3 2 3 4v18c0-2-2-3-4-3H5z"/><path d="M17 9c0-2 2-4 4-4h6v19h-6c-2 0-4 1-4 3"/></>,
  lab:<><path d="M12 3h8m-6 0v10L5 27h22l-9-14V3M9 20h14"/><circle cx="16" cy="23" r="1"/></>
 };
 return <svg className={'m-symbol '+className} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]||paths.space}</svg>;
}
function Progress({count,lang}:{count:number;lang:Language}){
 return <div className="m-progress"><div className="m-progress-label"><span>{copy[lang].learned}</span><strong>{count}/{lessonIds.length}</strong></div><progress aria-label={copy[lang].learned} value={count} max={lessonIds.length}/></div>;
}
function Cube({dimension}:{dimension:number}){
 return <svg viewBox="0 0 460 280" className="m-hero-diagram" aria-hidden="true">
  <defs><radialGradient id="museum-halo"><stop stopColor="#638fe1" stopOpacity=".25"/><stop offset="1" stopColor="#638fe1" stopOpacity="0"/></radialGradient><pattern id="museum-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" stroke="#7186ac" strokeOpacity=".09" fill="none"/></pattern></defs>
  <rect x="0" y="0" width="460" height="280" rx="24" fill="url(#museum-grid)"/><circle cx="230" cy="135" r="135" fill="url(#museum-halo)"/>
  <g stroke="#415976" strokeWidth="1" strokeDasharray="4 7" opacity=".65"><path d="M68 140H392M230 32V248"/></g>
  {dimension===0 && <><circle cx="230" cy="140" r="23" fill="none" stroke="#81dae8" opacity=".28"/><circle cx="230" cy="140" r="5.5" fill="#bef8ff"/></>}
  {dimension===1 && <g stroke="#81dae8" strokeWidth="2.4"><path d="M98 140H362"/>{[98,164,230,296,362].map(x=><circle key={x} cx={x} cy="140" r="3" fill="#81dae8"/>)}<circle cx="230" cy="140" r="7" stroke="#101c31" strokeWidth="2" fill="#f3f5ff"/><text x="370" y="157" fill="#aebed5" stroke="none" fontSize="13">x</text></g>}
  {dimension===2 && <g><path d="M144 56H316V228H144Z" fill="#80dcea" fillOpacity=".08" stroke="#81dae8" strokeWidth="2.4"/><path d="M144 142H316M230 56V228" stroke="#81dae8" strokeOpacity=".45" strokeDasharray="5 6"/><circle cx="230" cy="142" r="6" fill="#eaffff"/><text x="324" y="232" fill="#aebed5" fontSize="13">x</text><text x="132" y="48" fill="#aebed5" fontSize="13">y</text></g>}
  {dimension===3 && <g strokeLinejoin="round" strokeWidth="2">
   <path d="M142 78L238 22 334 78 238 134Z" fill="#81dae8" fillOpacity=".14" stroke="#a9f3ff"/>
   <path d="M142 78L238 134V250L142 194Z" fill="#7ba9fa" fillOpacity=".09" stroke="#81dae8"/>
   <path d="M238 134L334 78V194L238 250Z" fill="#b5a7f2" fillOpacity=".14" stroke="#b5a7f2"/>
   <path d="M142 194L238 138 334 194M238 22V138" fill="none" stroke="#b2c8e3" strokeOpacity=".39" strokeDasharray="5 5"/>
   {[[142,78],[238,22],[334,78],[238,134],[142,194],[334,194],[238,250]].map(([x,y])=><circle key={x+','+y} cx={x} cy={y} r="3.7" fill="#e9fcff" stroke="none"/>)}
   <g fill="#aebed5" stroke="none" fontSize="13"><text x="345" y="203">x</text><text x="239" y="18">y</text><text x="126" y="205">z</text></g>
  </g>}
 </svg>;
}
function Home({lang,saved}:{lang:Language;saved:Saved}){
 const t=copy[lang]; const [dimension,setDimension]=useState<number | null>(null); const [portalPaused,setPortalPaused]=useState(false);
 return <><section className="m-hero">
   <div className="m-hero-copy"><p className="m-eyebrow"><span className="m-status-dot"/>{t.heroEyebrow}</p>
   <h1 id="page-title" tabIndex={-1}>{t.heroTitle}</h1><p className="m-lead">{t.heroBody}</p>
   <div className="m-actions"><a className="m-button m-primary" href={getHref(lang,'learn',saved.lastLesson||lessonIds[0])}>{saved.lastLesson?t.resume:t.start}<Symbol name="arrow"/></a><a className="m-button m-secondary" href={getHref(lang,'lab','touch-lab')}>{t.free}</a></div>
   <p className="m-note">{t.heroNote}</p>
   {saved.lastLesson&&<Progress count={saved.checked.length} lang={lang}/>}
   </div>
   <div className="m-exhibit"><div className="m-exhibit-header"><span className="m-eyebrow">{t.heroExhibit}</span><b>{dimension===null?t.portalBadge:`${dimension}D`}</b></div>
   <div className="m-exhibit-visual">{dimension===null?<HomePortal lang={lang} paused={portalPaused} onToggleMotion={()=>setPortalPaused(v=>!v)}/>:<Cube dimension={dimension}/>}</div>
   <p className="m-exhibit-caption">{t.heroCaption}</p>
   <div className="m-shape-switch m-shape-switch-portal" role="group" aria-label={t.heroAria}>
    <button type="button" className={dimension===null?'active':''} aria-pressed={dimension===null} onClick={()=>setDimension(null)}>
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="m6 3 12 4v14L6 19z"/><path d="m9 7 6 2v8l-6-1z"/><path d="M6 3l3 4m9 0-3 2M18 21l-3-4M6 19l3-3"/></svg>{t.portalTab}
    </button>
    {t.heroDim.map((v,i)=><button type="button" className={dimension===i?'active':''} aria-pressed={dimension===i} key={i} onClick={()=>setDimension(i)}><span>{i}D</span>{v}</button>)}
   </div>
   <p className="m-exhibit-readout" aria-live="polite">{dimension===null?t.portalDesc:t.heroDesc[dimension]}</p></div>
  </section>
  <section className="m-journey" aria-labelledby="journey-title"><div className="m-section-head"><div><p className="m-eyebrow">{t.journey}</p><h2 id="journey-title">{t.journeyTitle}</h2><p>{t.journeyBody}</p></div><span className="m-numeric">{saved.checked.length}/{lessonIds.length} {t.checked}</span></div>
   <div className="m-chapters">{chapters.map((c,index)=>{const checked=c.lessons.filter(id=>saved.checked.includes(id)).length;return <a key={c.id} href={getHref(lang,'learn',c.lessons[0])} className="m-chapter" style={{'--chapter-color':c.color} as CSSProperties}><div className="m-chapter-top"><div className="m-chapter-icon"><Symbol name={c.icon}/></div><span className="m-chapter-no">{String(index+1).padStart(2,'0')}</span></div><div className="m-chapter-range">{c.range[lang]}</div><h3>{c.title[lang]}</h3><p>{c.description[lang]}</p><div className="m-chapter-footer"><span>{checked}/{c.lessons.length} {t.checked}</span><Symbol name="arrow"/></div></a>})}</div>
  </section></>;
}
function Sidebar({lang,current,saved}:{lang:Language;current:string;saved:Saved}){
 const t=copy[lang];const [mobileOpen,setMobileOpen]=useState(false);
 const [expanded,setExpanded]=useState<string[]>(()=>[getChapter(current)?.id||'space']);
 // Do not lose the active chapter when clicking forward or using history.
 useEffect(()=>{const active=getChapter(current)?.id;if(active)setExpanded(prev=>prev.includes(active)?prev:[...prev,active]);setMobileOpen(false)},[current]);
 return <aside className={'m-side '+(mobileOpen?'m-side-open':'')} aria-label={t.yourPath}><button type="button" className="m-side-toggle" onClick={()=>setMobileOpen(v=>!v)} aria-expanded={mobileOpen} aria-controls="chapter-menu">{mobileOpen?t.hideMenu:t.menu}<span aria-hidden="true">{mobileOpen?'−':'+'}</span></button>
 <div id="chapter-menu" className="m-side-content"><h2>{t.yourPath}</h2><Progress count={saved.checked.length} lang={lang}/><nav aria-label={t.journey}>{chapters.map((c,i)=>{
  const open=expanded.includes(c.id),active=(c.lessons as readonly string[]).includes(current);
  return <section className={'m-side-chapter '+(active?'active':'')} key={c.id} style={{'--chapter-color':c.color} as CSSProperties}><button type="button" className="m-side-heading" aria-expanded={open} aria-controls={'chapter-'+c.id} onClick={()=>setExpanded(prev=>prev.includes(c.id)?prev.filter(x=>x!==c.id):[...prev,c.id])}><span className="m-side-number">{String(i+1).padStart(2,'0')}</span><span>{c.title[lang]}<small>{c.lessons.filter(id=>saved.checked.includes(id)).length}/{c.lessons.length}</small></span><b aria-hidden="true">{open?'−':'+'}</b></button>
   <div id={'chapter-'+c.id} hidden={!open} className="m-side-links">{c.lessons.map(id=><a key={id} href={getHref(lang,'learn',id)} aria-current={id===current?'page':undefined} className={id===current?'selected':''}><span className={'m-mini-status '+(saved.checked.includes(id)?'done':'')} aria-label={saved.checked.includes(id)?t.correct:undefined}>{saved.checked.includes(id)?<Symbol name="check"/>:<i/>}</span><span>{titleById[id][lang]}</span></a>)}</div></section>})}</nav>
 <p className="m-note">{t.local}</p></div></aside>;
}
class SceneError extends Component<{lang:Language;children:ReactNode;fallback:ReactNode},{error:boolean}> {
 state={error:false};
 static getDerivedStateFromError(){return {error:true}}
 render(){if(!this.state.error)return this.props.children;const t=copy[this.props.lang];return <div className="m-error" role="alert"><h2>{t.error}</h2><p>{t.fallback}</p>{this.props.fallback}<button className="m-button m-secondary" onClick={()=>this.setState({error:false})}>{t.retry}</button></div>}
}
function Experiment({meta,lang}:{meta:SceneMeta;lang:Language}){
 const Scene=scenes[meta.id as keyof typeof scenes]; const t=copy[lang];
 return <SceneError lang={lang} key={meta.id} fallback={<p>{meta.plainExplanation}</p>}><Suspense fallback={<div className="m-loading" role="status">{t.sceneLoading}</div>}><Scene meta={meta}/></Suspense></SceneError>;
}
function QuickCheck({id,lang,completed,onPass}:{id:string;lang:Language;completed:boolean;onPass:()=>void}){
 const t=copy[lang],quiz=checks[id][lang], [choice,setChoice]=useState<number|null>(null);
 const correct=choice===quiz.answer;
 return <section className="m-quiz" aria-labelledby="quiz-title"><div className="m-quiz-title"><span className="m-quiz-icon"><Symbol name="check"/></span><div><h2 id="quiz-title">{t.check}</h2>{completed&&<span className="m-checked">{t.checkedAlready}</span>}</div></div>
 <p className="m-question">{quiz.question}</p><div className="m-answers" role="group" aria-label={quiz.question}>{quiz.choices.map((option,i)=><button type="button" aria-pressed={choice===i} key={i} className={choice===i?(correct?'correct':'wrong'):''} onClick={()=>{setChoice(i);if(i===quiz.answer)onPass()}}><span>{String.fromCharCode(65+i)}</span>{option}</button>)}</div>
 {choice!==null&&<div className={'m-feedback '+(correct?'right':'try')} role="status"><strong>{correct?t.correct:t.tryAgain}</strong><p>{correct?quiz.feedback:quiz.hint}</p></div>}</section>;
}
function Learn({lang,id,saved,onPass}:{lang:Language;id:string;saved:Saved;onPass:()=>void}){
 const t=copy[lang],chapter=getChapter(id)!, position=lessonIds.indexOf(id),meta=getScenes(lang).find(x=>x.id===id)!;
 const lessonIndex=(chapter.lessons as readonly string[]).indexOf(id);
 return <div className="m-learning" style={{'--chapter-color':chapter.color} as CSSProperties}><Sidebar lang={lang} current={id} saved={saved}/><div className="m-lesson"><header className="m-lesson-header"><div className="m-breadcrumb"><a href={getHref(lang,'home')}>{t.home}</a><span aria-hidden="true">/</span><span>{chapter.title[lang]}</span><span aria-hidden="true">/</span><span>{lessonIndex+1} {lang==='es'?'de':'of'} {chapter.lessons.length}</span></div><h1 id="page-title" tabIndex={-1}>{titleById[id][lang]}</h1><p>{meta.lesson}</p></header>
 <Experiment lang={lang} meta={meta}/><QuickCheck key={id+'-'+lang} lang={lang} id={id} completed={saved.checked.includes(id)} onPass={onPass}/>
 <nav className="m-lesson-nav" aria-label={t.yourPath}>{position>0?<a className="m-button m-secondary" href={getHref(lang,'learn',lessonIds[position-1])}>{t.prev}</a>:<a className="m-button m-secondary" href={getHref(lang,'home')}>{t.home}</a>}<span>{position+1}/{lessonIds.length}</span><a className="m-button m-primary" href={position===lessonIds.length-1?getHref(lang,'home'):getHref(lang,'learn',lessonIds[position+1])}>{position===lessonIds.length-1?t.finish:t.next}<Symbol name="arrow"/></a></nav></div></div>;
}
function Lab({lang,id,saved}:{lang:Language;id:string;saved:Saved}){
 const t=copy[lang],meta=getScenes(lang).find(x=>x.id===id);
 return <div className={'m-lab'+(id==='custom-lab'?' m-lab-workshop':'')}><header className="m-page-intro"><p className="m-eyebrow">{id==='custom-lab'?t.workshopEyebrow:t.lab}</p><h1 id="page-title" tabIndex={-1}>{id==='custom-lab'?t.workshopTitle:t.labTitle}</h1><p>{id==='custom-lab'?t.customDesc:t.labDescription}</p><a className="m-text-link" href={getHref(lang,'learn',saved.lastLesson||lessonIds[0])}>{t.backLearn}</a></header><nav className="m-lab-choices m-lab-choices-three" aria-label={t.lab}>{labIds.map((lab,i)=><a key={lab} href={getHref(lang,'lab',lab)} className={'m-lab-choice '+(id===lab?'selected':'')} aria-current={id===lab?'page':undefined}><Symbol name={i===0?'space':i===1?'lab':'extra'}/><div><strong>{titleById[lab][lang]}</strong><p>{i===0?t.shapeDesc:i===1?t.advancedDesc:t.customDesc}</p></div></a>)}</nav>{id==='custom-lab'?<SceneError lang={lang} key="custom-lab" fallback={<p>{t.customDesc}</p>}><Suspense fallback={<div className="m-loading" role="status">{t.sceneLoading}</div>}><ShapeWorkshop lang={lang}/></Suspense></SceneError>:meta&&<Experiment lang={lang} meta={meta}/>}</div>;
}
function Library({lang,saved}:{lang:Language;saved:Saved}){
 const t=copy[lang]; const librarySources=[
  {name:'CERN',url:'https://home.cern/science/physics/extra-dimensions-gravitons-and-tiny-black-holes',desc:lang==='es'?'Cómo se buscan dimensiones extra y qué significaría encontrar evidencia.':'How extra dimensions are searched for and what evidence would mean.'},
  {name:'Nobel Prize',url:'https://www.nobelprize.org/prizes/physics/2017/popular-information/',desc:lang==='es'?'Relatividad, espacio-tiempo y ondas gravitacionales.':'Relativity, spacetime and gravitational waves.'},
  {name:'Stanford Encyclopedia of Philosophy',url:'https://plato.stanford.edu/entries/quantum-gravity/',desc:lang==='es'?'Fundamentos y preguntas abiertas en gravedad cuántica.':'Foundations and open questions in quantum gravity.'}
 ];
 return <div className="m-library"><header className="m-page-intro"><p className="m-eyebrow">{t.library}</p><h1 id="page-title" tabIndex={-1}>{t.libraryTitle}</h1><p>{t.libraryDescription}</p></header>
 <section className="m-library-section"><h2>{t.terms}</h2><dl className="m-terms">{terms[lang].map(term=><div key={term.term}><dt>{term.term}</dt><dd>{term.definition}</dd></div>)}</dl></section>
 <section className="m-library-section"><h2>{t.sources}</h2><div className="m-source-grid">{librarySources.map(s=><a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer"><Symbol name="book"/><strong>{s.name}</strong><span>{s.desc}</span><span className="m-text-link">{lang==='es'?'Consultar fuente ↗':'Open source ↗'}</span></a>)}</div></section>
 <section className="m-library-section"><h2>{t.summary}</h2><Progress lang={lang} count={saved.checked.length}/><div className="m-recap">{chapters.map(c=><article key={c.id}><h3>{c.title[lang]}</h3>{c.lessons.map(id=><a key={id} href={getHref(lang,'learn',id)}><div><strong>{titleById[id][lang]}</strong><p>{getScenes(lang).find(s=>s.id===id)?.takeaway}</p></div><Symbol name={saved.checked.includes(id)?'check':'arrow'}/></a>)}</article>)}</div></section>
 <section className="m-library-section"><h2>{t.teacher}</h2><p>{t.teacherBody}</p></section></div>;
}
export default function App(){
 const [saved,setSaved]=useState<Saved>(readSaved);const [route,setRoute]=useState<Route>(()=>parseRoute(location.hash,saved.language));
 const lang=route.language,t=copy[lang],firstRender=useRef(true);
 useEffect(()=>{const onHash=()=>setRoute(parseRoute(location.hash,readSaved().language));window.addEventListener('hashchange',onHash);return ()=>window.removeEventListener('hashchange',onHash)},[]);
 useEffect(()=>{setSaved(prev=>({...prev,language:lang,lastLesson:route.area==='learn'?route.lesson:prev.lastLesson}));document.documentElement.lang=lang;document.title=(route.lesson?titleById[route.lesson]?.[lang]??t.heroTitle:route.area==='home'?t.heroTitle:route.area==='lab'?t.lab:route.area==='library'?t.libraryTitle:t.learn)+' | Dimensium';if(firstRender.current){firstRender.current=false;return}window.scrollTo(0,0);document.getElementById('page-title')?.focus({preventScroll:true})},[lang,route.area,route.lesson]);
 useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(saved))}catch{/* The app remains usable when storage is disabled. */}},[saved]);
 const setLanguage=(language:Language)=>{location.hash=getHref(language,route.area,route.lesson).slice(1)};
 const mark=()=>{if(route.lesson)setSaved(prev=>prev.checked.includes(route.lesson!)?prev:{...prev,checked:[...prev.checked,route.lesson!]})};
 const navigation:Area[]=['learn','lab','library'];
 return <I18nProvider value={{language:lang,setLanguage}}><div className="museum-app"><a className="m-skip" href="#main-content" onClick={e=>{e.preventDefault();document.getElementById('main-content')?.focus()}}>{t.skip}</a><header className="m-top"><div className="m-top-inner"><a className="m-brand" href={getHref(lang,'home')} aria-label={'Dimensium · '+t.home}><DimensiumMark/><span>DIMENSIUM</span></a><nav className="m-main-nav" aria-label={lang==='es'?'Navegación principal':'Main navigation'}>{navigation.map(area=><a key={area} href={getHref(lang,area,area==='learn'?saved.lastLesson||lessonIds[0]:area==='lab'?'touch-lab':undefined)} aria-current={route.area===area?'page':undefined}>{t[area]}</a>)}</nav><label className="m-language"><span className="m-sr">{t.language}</span><select value={lang} onChange={e=>setLanguage(e.target.value as Language)} aria-label={t.language}><option value="es">ES</option><option value="en">EN</option></select></label></div></header>
 <main id="main-content" className="m-main" tabIndex={-1}>{route.area==='home'?<Home lang={lang} saved={saved}/>:route.area==='learn'?<Learn lang={lang} id={route.lesson!} saved={saved} onPass={mark}/>:route.area==='lab'?<Lab lang={lang} id={route.lesson!} saved={saved}/>:<Library lang={lang} saved={saved}/>}</main><footer className="m-footer"><strong>{t.footer}</strong><span>{t.conceptual}</span><span>{t.preview}</span></footer></div></I18nProvider>;
}
