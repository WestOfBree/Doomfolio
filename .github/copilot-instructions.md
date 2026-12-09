# Copilot Instructions

- Use Next.js functional components with arrow functions.  
- Write TypeScript types or interfaces for all component props.  
- Style with Tailwind CSS; avoid inline styles.  
- Keep components small, clean, and modular.  
- Add short, meaningful comments for logic that isn't obvious.  
- Prefer accessibility-first HTML (semantic elements and labeled inputs).

### General Principles

- Always use arrow functions for components and utilities in Next.js
- Use Next.js functional components with hooks (no class components)
- Prefer TypeScript with Next.js for type safety
- Add concise comments for non-trivial logic only
- Keep functions small and focused (single responsibility)
- Focus on reusable code and components
- Ensure all buttons offer clear visual feedback on hover and active states, as well as cursor changes to indicate interactivity

### Styling

- Style with Tailwind CSS classes exclusively
- Avoid inline styles unless absolutely necessary
- Use consistent spacing and color schemes
- Ensure responsive design (mobile-first approach)
- Maintain a consistent design language across all components and pages throughout the project
- Utilize lib.tsx to centralize and manage shared color theme and design tokens

### Next.js Patterns

- Use `useState` and `useEffect` hooks appropriately
- Implement proper TypeScript types for props and state
- Handle loading and error states explicitly
- Prefer composition over prop drilling
- All links should have descriptive text and open in a new tab if they lead to external sites
- Use `rel="noopener noreferrer"` for external links to improve security and performance

### Accessibility

- Include aria-labels for interactive elements
- Ensure keyboard navigation support
- Use semantic HTML elements
- Provide alt text for images
- Ensure the portfolio is responsive and accessible to all users

### Performance

- Memoize expensive calculations with `useMemo`
- Optimize re-renders with `useCallback` when needed
- Avoid inline function definitions in JSX when performance matters
- Use lazy loading for images and other heavy assets to improve initial load times
- This project will also utilize firebase and firestorage for backend services and media storage, so the client can update their content and media assets dynamically
- Ensure proper security rules and access controls are implemented for firebase and firestorage to protect sensitive data and media assets

### Testing

- Write clear, descriptive test names
- Test user behavior, not implementation details
- Include edge cases and error scenarios

## Project-Specific Notes

- This is an professional portfolio for a tattoo and body piercing artist, showcasing their work and style, as well as personal artwork and projects for sale
- Prioritize clean, professional design and user experience with fun interactions where appropriate
- Color theme for the project will use dark and muted tones with accent colors
- Theme inspiration will be drawn for spooky aesthetics and the 1960s moster mash/horror culture, incorporating mystical and dark elements throughout the design
- Pay attention to typography and iconography to reinforce the thematic elements without compromising readability and usability
- Use **aged parchment, blackened leather, iron, wax seals, and tarnished brass** within the existing dark palette.
- Pair the serif display typography with a more gothic or medieval-inspired face.
- Frame content like illuminated manuscript pages, monster encyclopedias, or antique print catalogs.
- Replace generic section dividers with horns, bats, ravens, claws, occult sigils, or arcane weapon silhouettes.
- Add subtle paper grain, halftone textures, ink speckling, and distressed borders without reducing readability.
- Incorporate mystical symbols, alchemical diagrams, and occult motifs as decorative elements to enhance the thematic atmosphere.
- Use subtle animations and transitions to bring the mystical elements to life without overwhelming the user experience.
- Ensure that all interactive elements have clear focus states and are easily navigable via keyboard to maintain accessibility.
- Test the portfolio with screen readers to verify that all content is accessible and properly announced.

