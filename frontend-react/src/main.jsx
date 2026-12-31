import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'

import AgencyIdentity from './components/identity/AgencyIdentity'

import { agencyIdentity } from './data/agencyIdentity'

// Agency identity section

const identityRoot = document.getElementById(
  'react-identity-root'
)

if (identityRoot) {
  createRoot(identityRoot).render(
    <StrictMode>
      <AgencyIdentity
        content={agencyIdentity}
        sectionId="about-preview"
      />
    </StrictMode>
  )
}
