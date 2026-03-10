# eCENTtials

A modern minimal e-commerce web application for everyday household essentials.

## Concept

eCENTtials sells everyday household essential products at lower prices by removing all branding, labels, and fancy packaging. The website design reflects this philosophy: minimal, clean, and simple.

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Features

- **Minimal Design**: Black, white, and light grey color palette with clean typography
- **Mobile-First**: Fully responsive design optimized for all devices
- **Simple Architecture**: Clean component structure with easy maintainability
- **Fast Performance**: Optimized for speed and user experience

## Pages

- **Landing Page** (`/`) - Hero section and featured products
- **Products** (`/products`) - Browse all available products
- **Product Details** (`/products/[id]`) - Individual product information
- **Cart** (`/cart`) - Shopping cart management
- **Authentication** (`/auth`) - Login and registration
- **Account** (`/account`) - User profile and order management

## Design Philosophy

The design follows these principles:

1. **Minimalism**: No unnecessary elements, clean layouts
2. **Functionality**: Focus on user experience over flashy marketing
3. **Accessibility**: Clean typography and high contrast
4. **Performance**: Fast loading times and smooth interactions

## Color Palette

- **Black**: `#000000` - Primary text and elements
- **White**: `#FFFFFF` - Background and secondary elements
- **Light Grey**: `#F5F5F5` - Subtle backgrounds and borders
- **Medium Grey**: `#999999` - Secondary text
- **Dark Grey**: `#333333` - Primary text alternative

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Deploy

### Local Development

1. Build the application:
   ```bash
   npm run build
   ```

2. Start the production server:
   ```bash
   npm start
   ```

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

### Alternative Deployment Options

- **Netlify**: Drag and drop the `.next` folder
- **AWS Amplify**: Connect your GitHub repository
- **DigitalOcean**: Use App Platform
- **Render**: Deploy with one click

### Environment Variables

For production deployment, ensure:
- `NODE_ENV=production` (automatically set by Vercel)
- No additional environment variables needed for this demo

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── products/          # Product pages
│   ├── cart/              # Shopping cart
│   ├── auth/              # Authentication pages
│   ├── account/           # User account
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Header.tsx         # Site header
│   ├── Footer.tsx         # Site footer
│   ├── HeroSection.tsx    # Landing hero
│   └── ProductGrid.tsx    # Product display
├── lib/                   # Utility functions
└── types/                 # TypeScript type definitions
```

## Contributing

1. Keep the design minimal and clean
2. Follow the established color palette
3. Ensure mobile-first responsive design
4. Maintain type safety with TypeScript
5. Write clean, readable code

## License

MIT License - feel free to use this project for your own e-commerce needs.
