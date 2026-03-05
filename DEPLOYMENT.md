# Vercel configuration for Vite + React + TypeScript

## Build Settings
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## Environment Variables
You need to set the following environment variable in Vercel dashboard:
- `GEMINI_API_KEY`: Your Google Gemini API key

## Deployment Steps
1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your repository
5. Set the environment variable `GEMINI_API_KEY`
6. Click "Deploy"

## Local Development
```bash
npm install
npm run dev
```

## Build locally
```bash
npm run build
npm run preview
```
