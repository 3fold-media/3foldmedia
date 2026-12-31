import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'

import EditorialGallery from './components/portfolio/EditorialGallery'
import AgencyIdentity from './components/identity/AgencyIdentity'

import {
  portfolioContent,
  portfolioProjects,
} from './data/portfolio'

import { agencyIdentity } from './data/agencyIdentity'

// Editorial portfolio gallery

const portfolioRoot = document.getElementById(
  'react-portfolio-root'
)

if (portfolioRoot) {
  createRoot(portfolioRoot).render(
    <StrictMode>
      <EditorialGallery
        content={portfolioContent}
        projects={portfolioProjects}
        sectionId="work-preview"
      />
    </StrictMode>
  )
}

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
