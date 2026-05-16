# TMGuru - Brand Name Generator

A highly aesthetic, numerology-powered Brand Name Generator built with Next.js, React, Tailwind CSS, and Gemini AI. This application takes user preferences such as industry, target audience, brand positioning, and numerology details to generate tailored, premium brand names along with their available domain names.

## Features

- **AI-Powered Generation:** Leverages Google's Gemini AI to synthesize brand concepts.
- **Numerology Integration:** Calculates numerological destiny numbers and group numerology based on founders' birthdates.
- **Domain Availability Check:** Integrates with GoDaddy API to check domain availability in real-time.
- **High-End UI/UX:** Built with a "Dark Cosmos" visual aesthetic, micro-animations, and responsive layouts.
- **Result Persistence:** Saves generated names in MongoDB so they can be securely shared and retrieved later.
- **Shareable Links:** Provides public share links for generated brand names with beautiful preview certificates.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Frontend:** React 19, Vanilla CSS & Tailwind CSS v4
- **Database:** MongoDB
- **AI/LLM:** Google Gemini AI
- **Domain Checking:** GoDaddy API
- **Tooling:** Biome for formatting and linting, TypeScript

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v20 or higher
- **Package Manager**: pnpm (recommended), npm, or yarn
- **MongoDB Database**: A MongoDB cluster (e.g., MongoDB Atlas)

You will also need API keys for:
- Google Gemini API
- GoDaddy Developer API

## Setup and Installation

**1. Clone the repository**
```bash
git clone <repository-url>
cd brand-name-generator
```

**2. Install dependencies**
```bash
pnpm install
```

**3. Configure Environment Variables**

Create a `.env.local` file in the root directory and add the following keys:

```env
GEMINI_API_KEY=your_gemini_api_key
GODADDY_API_KEY=your_godaddy_api_key
GODADDY_API_SECRET=your_godaddy_api_secret
MONGODB_URI=your_mongodb_connection_string
```

Make sure to replace the placeholder values with your actual API keys.

**4. Start the Development Server**

```bash
pnpm dev
```

The application should now be running on `http://localhost:3000`.

## Scripts

- `pnpm dev`: Starts the Next.js development server.
- `pnpm build`: Builds the app for production.
- `pnpm start`: Runs the built app in production mode.
- `pnpm format`: Formats code using Biome.
- `pnpm lint`: Lints the codebase using Biome.

## Folder Structure

- `app/`: Next.js App Router endpoints, pages, and layouts.
  - `api/`: Backend API routes (e.g., generation, database interaction).
  - `results/`: Pages displaying generated brand results.
  - `share/`: Public shareable results pages.
- `components/`: Reusable React components (forms, layouts, cards).
  - `brand-form/`: Multi-step input form components.
- `lib/`: Utility functions (MongoDB connection, Numerology calculator, GoDaddy integrations).
- `types/`: Shared TypeScript definitions.
- `public/`: Static assets.

## Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## License
This project is licensed under the MIT License.
