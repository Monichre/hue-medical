# BCMS Content Models for Hue Medical

Based on the existing components, here are the recommended content models:

## 1. Hero Section (`hero`)

**Fields:**
- `title` (Rich Text) - Main headline
- `subtitle` (Rich Text) - Secondary text
- `background_image` (Media) - Hero background image
- `primary_button_text` (Text) - First CTA button text
- `primary_button_link` (Text) - First CTA button link
- `secondary_button_text` (Text) - Second CTA button text
- `secondary_button_link` (Text) - Second CTA button link

## 2. Services (`services`)

**Fields:**
- `section_title` (Rich Text) - "DEP THEAPY"
- `section_subtitle` (Rich Text) - Description text
- `background_image` (Media) - Background decorative image
- `services` (Array of):
  - `title` (Text) - Service name
  - `description` (Rich Text) - Service description
  - `link_url` (Text) - Learn more link

## 3. Expert Q&A (`expert_qa`)

**Fields:**
- `section_title` (Rich Text) - "Expert Insights"
- `featured_image` (Media) - Left side image
- `image_caption` (Text) - Image caption
- `quote` (Rich Text) - Featured quote
- `questions` (Array of):
  - `question` (Text) - FAQ question
  - `answer` (Rich Text) - FAQ answer

## 4. Meet Angelica (`meet_angelica`)

**Fields:**
- `name` (Text) - Provider name
- `title` (Text) - Professional title
- `subtitle` (Text) - Role description
- `bio_paragraphs` (Array of Rich Text) - Biography sections
- `credentials` (Array of):
  - `category` (Text) - Education, Certifications, etc.
  - `items` (Array of Text) - Individual credentials
- `experience_highlight` (Rich Text) - Experience summary

## 5. Recovery Re-Imagined (`recovery_reimagined`)

**Fields:**
- `title` (Rich Text) - Section headline
- `description` (Rich Text) - Section description
- `features` (Array of):
  - `title` (Text) - Feature name
  - `description` (Rich Text) - Feature description
  - `icon` (Text) - Icon identifier

## 6. Begin Your Journey (`begin_journey`)

**Fields:**
- `title` (Rich Text) - Call-to-action headline
- `description` (Rich Text) - CTA description
- `button_text` (Text) - Button text
- `button_link` (Text) - Button URL
- `background_image` (Media) - Section background

## 7. Global Settings (`global_settings`)

**Fields:**
- `site_title` (Text) - Site name
- `site_description` (Rich Text) - Meta description
- `primary_color` (Text) - Brand color hex
- `secondary_color` (Text) - Secondary color hex
- `contact_phone` (Text) - Phone number
- `contact_email` (Text) - Email address

## Quick Setup Instructions

1. **Create BCMS Account**: Go to thebcms.com and create account
2. **Get API Credentials**: Copy org ID, instance ID, and API keys
3. **Add to Environment**: Set environment variables in `.env.local`
4. **Create Content Models**: Use the models above in BCMS dashboard
5. **Add Content**: Populate with existing hardcoded content
6. **Update Components**: Use generated TypeScript types

The existing build process already includes BCMS type generation with `bcms --pull types --lng ts`.