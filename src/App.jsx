import './App.css'
import { lazy, Suspense, useEffect, useState } from 'react'
import HomeProbability from './best/HomeProbability'
import { Dungeon } from './best/Dungeon'

// The live homepage is layout I of HomeProbability.
// Local-only design experiments while running `npm run dev`:
//   ?v=probability  all layouts with the switcher
//   ?v=combo        the combo design
//   ?v=notebook     the previous (notebook) homepage
// Never shown on the deployed site.
const Home = lazy(() => import('./best/Home').then(m => ({ default: m.Home })))
const HomeCombo = lazy(() => import('./best/HomeCombo'))
const previewVersion = import.meta.env.DEV ? new URLSearchParams(window.location.search).get('v') : null
const showProbability = previewVersion === 'probability'
const showCombo = previewVersion === 'combo'
const showNotebook = previewVersion === 'notebook'

// Every link except in-page anchors (the side table of contents) opens in a new tab.
const openLinksInNewTab = (event) => {
  const anchor = event.target.closest && event.target.closest('a[href]')
  if (!anchor) return
  const href = anchor.getAttribute('href')
  if (!href || href.startsWith('#')) return
  anchor.target = '_blank'
  anchor.rel = 'noopener noreferrer'
}

function App() {
  const [isDungeon, setIsDungeon] = useState(false)

  useEffect(() => {
    document.addEventListener('click', openLinksInNewTab, true)
    return () => document.removeEventListener('click', openLinksInNewTab, true)
  }, [])

  const toggleDungeon = () => {
    setIsDungeon(!isDungeon)
  }

  return (
    <>
      {isDungeon ? (
        <Dungeon setIsDungeon={toggleDungeon}/>
      ) : showCombo ? (
        <Suspense fallback={null}><HomeCombo setIsDungeon={toggleDungeon}/></Suspense>
      ) : showNotebook ? (
        <Suspense fallback={null}><Home setIsDungeon={toggleDungeon}/></Suspense>
      ) : showProbability ? (
        <HomeProbability setIsDungeon={toggleDungeon}/>
      ) : (
        <HomeProbability setIsDungeon={toggleDungeon} locked="i"/>
      )}
    </>
  )
}

export default App
