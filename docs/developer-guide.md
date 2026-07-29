# Developer Guide - Phase 3

## Design System

- **Tailwind CSS**: Core utility framework.
- **Typography**: Inter (Body), Outfit (Display), JetBrains Mono (Monospace/Code).
- **Colors**: Defined in Tailwind config using standard palettes (primary, secondary) and gray-scales.
- **Components**: The `/src/components/ui` folder contains headless/styled functional components.
  
## State Management

- **Local State**: Managed via React `useState` and `useReducer`.
- **Global State**: We use React Context for Auth (`AuthContext.tsx`).
- **Cart State**: Currently localized, ready for Context/Redux in Phase 4.

## Mock Service Layer

The current application operates in a completely detached front-end mode.
All data access goes through the **Repository Pattern** (`/src/repositories/`).

\`\`\`typescript
import { productRepository } from '../repositories/productRepository';
const products = await productRepository.getProducts(1, 10);
\`\`\`

The Mock repository implements the actual interface but returns stubbed JSON from `mockData.ts`.

## Future Firebase Integration (Phase 4)

To connect the application to live data:
1. Initialize Firebase in `src/config/firebase.ts`.
2. Create `FirestoreProductRepository` implementing `ProductRepository`.
3. Swap `productRepository = new MockProductRepository()` to `new FirestoreProductRepository()`.
4. The React components will require ZERO changes if they consume the interface correctly.

## Quality Standards

- **TypeScript**: `strict: true`. No implicit any.
- **Testing**: Vitest for unit/components, Playwright for E2E.
- **ESLint**: Zero warning policy enforced on PRs.
