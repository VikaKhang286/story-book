# README.md

This file provides guidance when working with code in this repository.

## Project Overview

## Essential Commands

### Development
- `yarn dev` - Start Hugo development server
- `yarn start` - Start production server (minified, no live reload)
- `yarn build` - Build site for production

### Docker
```bash
docker build -t hugo-site .
docker run -p 1313:1313 hugo-site
```

The Docker image pins Hugo v0.170.1 and uses Go 1.27.0 to build it. Local `yarn dev` and `yarn build` commands use the `hugo` executable on `PATH`, which must be version 0.170.1 or newer.

## Architecture Overview

### Configuration Structure
- **hugo.yaml**: Main site configuration (baseURL, title, theme)
- **config.toml**: URL structure configuration for posts
- **themes/free/hugo.toml**: Theme-specific config including menu structure

### Content Architecture
The site uses structured front matter extensively:
- Homepage (`content/_index.md`) contains banner, features, and posts sections
- Navigation is dual-layered: Hugo menus + custom YAML in `data/navigation.yaml`

### Theme Structure
The custom "free" theme uses:
- Modular partial blocks in `themes/free/layouts/partials/blocks/`
- SCSS with Tailwind CSS integration
- Component-based architecture for banner, features sections

### External Content Integration
- Automatically converts API responses to Hugo-compatible markdown files
- Updates post index for blog listing

### Frontend Stack
- Tailwind CSS with Typography and Forms plugins
- PostCSS for processing
- Custom SCSS components for buttons and tables
- Light/dark theme toggle, initialized from the system preference and saved for future visits

## Key Development Patterns

### Adding New Content
1. Static pages: Create markdown files in `content/`
2. Use structured front matter matching existing patterns

### Theme Customization
- Modify layouts in `themes/free/layouts/`
- Add styles in `themes/free/assets/scss/`
- Update partials for reusable components