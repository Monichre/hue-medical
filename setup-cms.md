# Quick CMS Setup Guide

## 🚀 IMMEDIATE SETUP (5 minutes)

### 1. Create BCMS Account
- Go to [thebcms.com](https://thebcms.com)
- Sign up for free account
- Create new project

### 2. Get API Credentials
- Go to Settings → API Keys
- Create new API key
- Copy: Org ID, Instance ID, API Key ID, API Key Secret

### 3. Configure Environment
```bash
# Copy example env file
cp .env.local.example .env.local

# Add your BCMS credentials to .env.local:
BCMS_ORG_ID=your_org_id_here
BCMS_INSTANCE_ID=your_instance_id_here  
BCMS_API_KEY_ID=your_api_key_id_here
BCMS_API_KEY_SECRET=your_api_key_secret_here
```

### 4. Test Connection
```bash
# This will test BCMS connection and pull types
npm run dev
```

## 📋 CONTENT MODELS TO CREATE

Create these templates in your BCMS dashboard:

### 1. hero
- title (Rich Text)
- subtitle (Rich Text) 
- background_image (Media)
- primary_button_text (Text)
- primary_button_link (Text)
- secondary_button_text (Text)
- secondary_button_link (Text)

### 2. services
- section_title (Rich Text)
- section_subtitle (Rich Text)
- background_image (Media)
- services (Array):
  - title (Text)
  - description (Rich Text)
  - link_url (Text)

### 3. expert_qa
- section_title (Rich Text)
- featured_image (Media)
- image_caption (Text)
- quote (Rich Text)
- questions (Array):
  - question (Text)
  - answer (Rich Text)

(See bcms-content-models.md for complete list)

## 🔄 GRADUAL MIGRATION

### Phase 1: Add CMS Data (Zero Code Impact)
1. Create content models in BCMS
2. Add content that matches your existing hardcoded data
3. Test fetching with existing components unchanged

### Phase 2: Switch Components One by One
```tsx
// Before (hardcoded)
import {Hero} from '@/components/home/Hero'

// After (CMS-powered)
import {HeroWithCMS} from '@/components/home/HeroWithCMS'
const heroContent = await fetchBCMSContent.getHero()
<HeroWithCMS content={heroContent} />
```

### Phase 3: Replace Original Components
Once tested, replace original components with CMS versions.

## 🛠 DEVELOPMENT WORKFLOW

```bash
# Start dev server (automatically pulls BCMS types)
npm run dev

# Manual type generation
npx @thebcms/cli --pull types --lng ts

# Build with CMS
npm run build
```

## ✅ BENEFITS

- **Zero Breaking Changes**: Existing site works exactly the same
- **Gradual Migration**: Switch components one at a time
- **Content Management**: Non-technical team can update content
- **Type Safety**: Generated TypeScript types for all content
- **Performance**: Static generation with dynamic content
- **Fallbacks**: Components work even if CMS is unavailable

## 🔧 TROUBLESHOOTING

### CMS Connection Issues
- Check environment variables are set correctly
- Verify API key permissions in BCMS dashboard
- Check network connectivity

### Type Generation Issues
```bash
# Clear and regenerate types
rm -rf bcms
npx @thebcms/cli --pull types --lng ts
```

### Content Not Showing
- Verify content exists in BCMS dashboard
- Check template IDs match your code
- Review browser console for errors

Your existing site continues to work perfectly while you gradually move to CMS management!