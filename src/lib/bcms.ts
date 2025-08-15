import { Client } from '@thebcms/client'

// Initialize BCMS client (constructor signature: orgId, instanceId, apiKey, options?)
const bcmsClient = new Client(
  process.env.BCMS_ORG_ID || '',
  process.env.BCMS_INSTANCE_ID || '',
  {
    id: process.env.BCMS_API_KEY_ID || '',
    secret: process.env.BCMS_API_KEY_SECRET || '',
  },
  {
    cmsOrigin: process.env.BCMS_ORIGIN || '',
    useMemCache: true,
    debug: false,
    enableSocket: false,
    injectSvg: true,
  }
)

// Content fetching utilities
export const fetchBCMSContent = {
  // Get hero section content
  async getHero() {
    try {
      const entries = await bcmsClient.entry.getAll('hero')
      return entries[0] // Assuming single hero entry
    } catch (error) {
      console.warn('Failed to fetch hero content from BCMS:', error)
      return null
    }
  },

  // Get services content
  async getServices() {
    try {
      const entries = await bcmsClient.entry.getAll('services')
      return entries[0] // Assuming single services entry
    } catch (error) {
      console.warn('Failed to fetch services content from BCMS:', error)
      return null
    }
  },

  // Get expert Q&A content
  async getExpertQA() {
    try {
      const entries = await bcmsClient.entry.getAll('expert_qa')
      return entries[0]
    } catch (error) {
      console.warn('Failed to fetch expert Q&A content from BCMS:', error)
      return null
    }
  },

  // Get Meet Angelica content
  async getMeetAngelica() {
    try {
      const entries = await bcmsClient.entry.getAll('meet_angelica')
      return entries[0]
    } catch (error) {
      console.warn('Failed to fetch Meet Angelica content from BCMS:', error)
      return null
    }
  },

  // Get Recovery Re-Imagined content
  async getRecoveryReImagined() {
    try {
      const entries = await bcmsClient.entry.getAll('recovery_reimagined')
      return entries[0]
    } catch (error) {
      console.warn('Failed to fetch Recovery Re-Imagined content from BCMS:', error)
      return null
    }
  },

  // Get Begin Your Journey content
  async getBeginJourney() {
    try {
      const entries = await bcmsClient.entry.getAll('begin_journey')
      return entries[0]
    } catch (error) {
      console.warn('Failed to fetch Begin Journey content from BCMS:', error)
      return null
    }
  },

  // Get global settings
  async getGlobalSettings() {
    try {
      const entries = await bcmsClient.entry.getAll('global_settings')
      return entries[0]
    } catch (error) {
      console.warn('Failed to fetch global settings from BCMS:', error)
      return null
    }
  },

  // Get all homepage content at once for better performance
  async getHomepageContent() {
    try {
      const [
        hero,
        services,
        expertQA,
        meetAngelica,
        recoveryReImagined,
        beginJourney,
        globalSettings,
      ] = await Promise.all([
        this.getHero(),
        this.getServices(),
        this.getExpertQA(),
        this.getMeetAngelica(),
        this.getRecoveryReImagined(),
        this.getBeginJourney(),
        this.getGlobalSettings(),
      ])

      return {
        hero,
        services,
        expertQA,
        meetAngelica,
        recoveryReImagined,
        beginJourney,
        globalSettings,
      }
    } catch (error) {
      console.error('Failed to fetch homepage content:', error)
      return null
    }
  },
}

// Helper function to get media URL from BCMS
export const getBCMSMediaUrl = (media: any) => {
  if (!media) return ''
  return `https://media.thebcms.com/${process.env.BCMS_ORG_ID}/${media._id}/${media.name}`
}

// Helper function to parse rich text content
export const parseBCMSRichText = (richText: any) => {
  if (!richText) return ''
  // This is a simplified parser - you might want to use a proper rich text parser
  return richText.text || ''
}

export default bcmsClient