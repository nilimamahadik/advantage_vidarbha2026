# Plan: Convert .tsx to .jsx

## Steps
1. Rename all `.tsx` files to `.jsx`.
2. Remove all TypeScript-specific syntax from each file.
3. Update any imports referencing `.tsx` files.
4. Adjust project configuration (remove TypeScript config, update ESLint, etc.).

## List of .tsx files to convert
- src/main.tsx
- src/pages/NotFound.tsx
- src/pages/Index.tsx
- src/pages/AuthPage.tsx
- src/pages/AdminLoginPage.tsx
- src/pages/AdminLogin.tsx
- src/App.tsx
- src/hooks/use-mobile.tsx
- src/context/AuthContext.tsx
- src/components/NavLink.tsx
- src/components/vendor/VendorHelpTickets.tsx
- src/components/vendor/VendorAssignments.tsx
- src/components/ui/tooltip.tsx
- src/components/ui/toggle.tsx
- src/components/ui/toggle-group.tsx
- src/components/ui/toaster.tsx
- src/components/ui/toast.tsx
- src/components/ui/textarea.tsx
- src/components/ui/tabs.tsx
- src/components/ui/table.tsx
- ...

(Full list in workspace)
