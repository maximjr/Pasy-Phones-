# Documentation Structure

Welcome to the PASY Enterprise platform developer documentation. This project is currently in **Phase 3 (Enterprise Readiness & Hardening)**.

## Project Architecture

- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Charts**: Recharts

The application uses a **feature-driven** folder structure, isolating domain models, services, and repositories to prepare for backend integration.

## Folder Structure

\`\`\`text
/src
  /assets        # Static assets like images and global CSS
  /components    # Reusable UI components (buttons, inputs, layouts)
    /Admin       # Admin-specific components
    /Customer    # Customer portal components
    /ui          # Core UI primitives
  /config        # Environment and feature flag configurations
  /contexts      # React contexts (AuthContext, etc.)
  /data          # Mock data sets
  /domain        # TypeScript domain models and interfaces
  /lib           # Utility libraries (e.g. cn for tailwind)
  /pages         # Route-level page components
    /Admin       # Admin modules
    /Auth        # Authentication pages
    /Customer    # Customer account pages
  /repositories  # Data access abstractions (currently hitting mock service)
  /services      # API client and business logic services
  /utils         # Helper functions (logger, etc.)
\`\`\`

## Future Firebase Integration (Phase 4)

1. **Authentication**: Swap \`AuthContext.tsx\` mock logic with \`firebase/auth\`.
2. **Database**: Implement concrete repositories (e.g., \`FirestoreProductRepository\`) that implement the interfaces in \`/src/repositories/\`.
3. **Storage**: Replace mock image URLs with Firebase Storage references.
4. **Cloud Functions**: Hook up the mock API client in \`/src/services/apiClient.ts\` to hit Firebase Cloud Functions or direct Firestore queries.

## Coding Standards

- **Strict TypeScript**: Use proper interfaces in \`/src/domain\`, avoid \`any\`.
- **Error Boundaries**: Wrap major feature modules with \`<ErrorBoundary>\`.
- **Logging**: Use \`logger.info()\` and \`logger.error()\` instead of \`console.log\`.
