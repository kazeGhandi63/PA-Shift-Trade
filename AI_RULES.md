# AI Development Rules

This document outlines the technology stack and coding conventions for this project to ensure consistency and maintainability.

## Tech Stack

This is a modern web application built with the following technologies:

*   **Framework:** React with TypeScript for building the user interface.
*   **Build Tool:** Vite for fast development and optimized builds.
*   **Styling:** Tailwind CSS for all styling. All styles are applied directly in the components using utility classes.
*   **State Management:** Local component state is managed with React Hooks (`useState`, `useCallback`). There is no global state management library.
*   **AI Integration:** The `@google/genai` library is used for generative AI features, wrapped in the `services/geminiService.ts` module.
*   **Icons:** Custom SVG components are used for icons, located in `src/components/icons`.
*   **Linting/Formatting:** Standard TypeScript and React best practices are followed.

## Library and Component Usage Rules

*   **Styling:** Exclusively use **Tailwind CSS** for all styling needs. Do not add custom CSS files or inline `style` attributes unless absolutely necessary.
*   **Components:**
    *   Create new components in the `src/components/` directory.
    *   Each component must reside in its own file (e.g., `MyComponent.tsx`).
    *   Keep components small and focused on a single responsibility.
*   **Icons:** For new icons, follow the existing pattern by creating a new React component in `src/components/icons/`.
*   **State Management:**
    *   For local component state, use React's built-in hooks like `useState` and `useReducer`.
    *   Avoid introducing complex state management libraries like Redux or Zustand.
*   **AI Features:** All interactions with the Gemini API should go through the `services/geminiService.ts` file.
*   **Types:** Define all shared types and interfaces in the central `src/types.ts` file.
*   **Code Structure:**
    *   Keep all source code within the `src/` directory.
    *   Utility functions and constants should be placed in their respective files (`constants.ts`, etc.).