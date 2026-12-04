import { createRoot } from 'react-dom/client'
import SeraHero from './se-hero'
import SeraApps from './se-apps'
import SeraCards from './se-cards'
import SeraChanges from './se-changes'
import SeraFleet from './se-fleet'

// Mounts each scene into its slot on /sera/, replacing the still left there
// for browsers without JavaScript.
const scenes = { 'se-hero-stage': SeraHero, 'se-apps-stage': SeraApps, 'se-cards-stage': SeraCards, 'se-changes-stage': SeraChanges, 'se-fleet-stage': SeraFleet }

for (const [id, Scene] of Object.entries(scenes)) {
  const slot = document.getElementById(id)
  if (slot) createRoot(slot).render(<Scene />)
}
