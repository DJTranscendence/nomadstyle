# Nomadstyle | Objects With Stories

A high-end curated discovery platform for handmade objects and rare finds created and discovered across the world.

## Features

- **Discoveries Map**: Full-frame interactive Google Maps integration (Satellite/Hybrid view) showing origin points with cinematic pan-and-zoom.
- **Discovery Gallery**: Three-column editorial grid with advanced filtering by category, region, artisan, and price.
- **Small-Batch Engine**: Integrated recommendation system on product pages to handle limited availability with curated alternatives.
- **AI Editorial Assistant**: Genkit-powered flows for weaving cultural narratives and automating newsletter drafts.
- **Newsletter Workstation**: Functional subscription system and admin dashboard for editorial management.

## Setup

1. **Environment Variables**:
   Create a `.env` file in the root and add your Google Maps API Key:
   ```env
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_key_here
   ```

2. **Installation**:
   ```bash
   npm install
   ```

3. **Local Development**:
   ```bash
   npm run dev
   ```

## Git Migration Instructions

To push this project to your own repository, run the following commands in your terminal:

1. **Initialize Git**:
   ```bash
   git init
   ```

2. **Stage and Commit**:
   ```bash
   git add .
   git commit -m "feat: complete Nomadstyle discovery platform with live map and small-batch recommendations"
   ```

3. **Push to Remote**:
   ```bash
   git remote add origin <your-repository-url>
   git branch -M main
   git push -u origin main
   ```
