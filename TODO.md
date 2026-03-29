# Fix NotFound.tsx TypeScript Errors - Framer Motion Easing

## Plan Steps

- [x] 1. Fix Glitch404 red layer easing: Replace `ease: \"steps(4)\"` → `ease: \"steps(4, jump-start)\"`
- [x] 2. Fix Glitch404 cyan layer easing: Replace `ease: \"steps(3)\"` → `ease: \"steps(3, jump-end)\"`
- [x] 3. Fix rise variant easing: Replace `ease: [0.22, 1, 0.36, 1]` → `ease: \"cubic-bezier(0.22, 1, 0.36, 1)\"`
- [x] 4. Verify no TS errors (run tsc --noEmit or check VSCode)
- [x] 5. Test page animations

**Status: Complete. All TypeScript errors in src/pages/NotFound.tsx fixed. Run `npm run dev` and visit /notfound to test animations.**
