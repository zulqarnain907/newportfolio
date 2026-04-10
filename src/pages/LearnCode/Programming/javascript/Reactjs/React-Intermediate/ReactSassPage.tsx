import { useState } from "react";
import {
  Copy,
  Check,
  Zap,
  CheckCircle,

  BookOpen,

  Code2,
  ExternalLink,
  Palette,
 
  Database,

} from "lucide-react";

// ─── Reusable Components ──────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span className="w-2 h-8 mr-3 rounded shrink-0 bg-pink-500" />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  copiedId,
  onCopy,
  language = "scss",
}: {
  id: string;
  code: string;
  label?: string;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
  language?: string;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-gray-100 px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-gray-900">{label}</span>
          <span className="text-xs bg-pink-100 text-pink-700 px-2 py-0.5 rounded uppercase">
            {language}
          </span>
        </div>
        <button
          onClick={() => onCopy(code, id)}
          className="h-8 px-2 rounded text-gray-700 hover:text-gray-900 hover:bg-gray-200 transition-colors flex items-center gap-1 text-sm"
        >
          {copiedId === id ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span className="text-green-500">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="bg-gray-900 p-4 sm:p-6 overflow-x-auto">
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-green-400 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  bgColor = "pink",
  children,
}: {
  emoji?: string;
  title?: string;
  bgColor?: "pink" | "blue" | "yellow" | "green" | "red" | "purple" | "orange";
  children: React.ReactNode;
}) {
  const colorMap = {
    pink: "bg-pink-50 border-pink-400",
    blue: "bg-blue-50 border-blue-400",
    yellow: "bg-yellow-50 border-yellow-400",
    green: "bg-green-50 border-green-400",
    red: "bg-red-50 border-red-400",
    purple: "bg-purple-50 border-purple-400",
    orange: "bg-orange-50 border-orange-400",
  };
  
  return (
    <div className={`${colorMap[bgColor]} border-l-4 p-4 rounded my-6`}>
      <p className="text-sm text-gray-800">
        <strong className="font-semibold">
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function FeatureCard({ icon, title, desc, color = "pink" }: { icon: React.ReactNode; title: string; desc: string; color?: string }) {
  const colorClasses = {
    pink: "bg-pink-50 border-pink-200 text-pink-600",
    blue: "bg-blue-50 border-blue-200 text-blue-600",
    green: "bg-green-50 border-green-200 text-green-600",
    purple: "bg-purple-50 border-purple-200 text-purple-600",
    orange: "bg-orange-50 border-orange-200 text-orange-600",
  };
  
  return (
    <div className={`${colorClasses[color as keyof typeof colorClasses]} rounded-lg p-4 border`}>
      <div className="flex items-center gap-3 mb-2">
        <div className="text-2xl">{icon}</div>
        <h3 className="font-bold text-gray-900">{title}</h3>
      </div>
      <p className="text-sm text-gray-600">{desc}</p>
    </div>
  );
}

// ─── Main Page Component ──────────────────────────────────────────────────────

const ReactSassPage = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  
  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };
  
  const cbp = { copiedId, onCopy: handleCopy };

  // Sample SCSS code snippets
  const scssExamples = {
    variables: `// _variables.scss
// Define your design tokens
$primary-color: #ec4899;
$secondary-color: #8b5cf6;
$success-color: #10b981;
$error-color: #ef4444;
$warning-color: #f59e0b;

// Typography
$font-family-base: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
$font-size-small: 0.875rem;
$font-size-base: 1rem;
$font-size-large: 1.25rem;
$font-size-xl: 1.5rem;

// Spacing
$spacing-unit: 8px;
$spacing-xs: $spacing-unit * 0.5;  // 4px
$spacing-sm: $spacing-unit;         // 8px
$spacing-md: $spacing-unit * 2;     // 16px
$spacing-lg: $spacing-unit * 3;     // 24px
$spacing-xl: $spacing-unit * 4;     // 32px

// Breakpoints
$breakpoint-mobile: 576px;
$breakpoint-tablet: 768px;
$breakpoint-desktop: 992px;
$breakpoint-wide: 1200px;

// Shadows
$shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
$shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
$shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
$shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);

// Borders
$border-radius-sm: 0.25rem;
$border-radius-md: 0.375rem;
$border-radius-lg: 0.5rem;
$border-radius-xl: 0.75rem;
$border-radius-full: 9999px;

// Transitions
$transition-fast: 150ms ease-in-out;
$transition-base: 300ms ease-in-out;
$transition-slow: 500ms ease-in-out;`,

    nesting: `// Component styles with nesting
.button {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 0.5rem;
  cursor: pointer;
  transition: all 300ms ease-in-out;
  
  // & references parent selector
  &:hover {
    transform: translateY(-2px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  // Variants (BEM-like)
  &--primary {
    background-color: $primary-color;
    color: white;
    
    &:hover {
      background-color: darken($primary-color, 10%);
    }
  }
  
  &--secondary {
    background-color: $secondary-color;
    color: white;
  }
  
  &--outline {
    background-color: transparent;
    border: 2px solid $primary-color;
    color: $primary-color;
  }
  
  // Sizes
  &--small {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }
  
  &--large {
    padding: 1rem 2rem;
    font-size: 1.125rem;
  }
  
  // Disabled state
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
  
  // Icon inside button
  .icon {
    width: 1.25rem;
    height: 1.25rem;
  }
}

// Card component with nesting
.card {
  background: white;
  border-radius: $border-radius-lg;
  box-shadow: $shadow-md;
  overflow: hidden;
  transition: $transition-base;
  
  &:hover {
    box-shadow: $shadow-lg;
    transform: translateY(-4px);
  }
  
  &__header {
    padding: $spacing-lg;
    border-bottom: 1px solid #e5e7eb;
    
    h3 {
      margin: 0;
      font-size: $font-size-large;
      font-weight: 600;
    }
  }
  
  &__body {
    padding: $spacing-lg;
  }
  
  &__footer {
    padding: $spacing-lg;
    border-top: 1px solid #e5e7eb;
    background-color: #f9fafb;
  }
}`,

    mixins: `// _mixins.scss
// Responsive design mixins
@mixin mobile {
  @media (max-width: #{$breakpoint-mobile}) {
    @content;
  }
}

@mixin tablet {
  @media (min-width: #{$breakpoint-mobile + 1}) and (max-width: #{$breakpoint-tablet}) {
    @content;
  }
}

@mixin desktop {
  @media (min-width: #{$breakpoint-tablet + 1}) {
    @content;
  }
}

// Flexbox mixins
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

@mixin flex-between {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

@mixin flex-column {
  display: flex;
  flex-direction: column;
}

// Typography mixins
@mixin text-truncate {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

@mixin line-clamp($lines) {
  display: -webkit-box;
  -webkit-line-clamp: $lines;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

// Button mixin
@mixin button-variant($bg-color, $text-color: white) {
  background-color: $bg-color;
  color: $text-color;
  
  &:hover {
    background-color: darken($bg-color, 10%);
  }
  
  &:active {
    background-color: darken($bg-color, 15%);
  }
}

// Usage examples
.container {
  @include desktop {
    max-width: 1200px;
    margin: 0 auto;
  }
  
  @include tablet {
    padding: 0 $spacing-lg;
  }
  
  @include mobile {
    padding: 0 $spacing-md;
  }
}

.title {
  @include text-truncate;
}

.description {
  @include line-clamp(3);
}`,

    functions: `// _functions.scss
// Color manipulation functions
@function lighten-color($color, $amount) {
  @return lighten($color, $amount);
}

@function darken-color($color, $amount) {
  @return darken($color, $amount);
}

@function rgba-color($color, $alpha) {
  @return rgba($color, $alpha);
}

// Spacing functions
@function spacing($multiplier) {
  @return $spacing-unit * $multiplier;
}

// Responsive font size
@function responsive-font($min-size, $max-size) {
  @return calc(#{$min-size}px + (#{$max-size} - #{$min-size}) * ((100vw - 320px) / (1200 - 320)));
}

// Z-index management
$z-layers: (
  'dropdown': 1000,
  'sticky': 1020,
  'fixed': 1030,
  'modal-backdrop': 1040,
  'modal': 1050,
  'popover': 1060,
  'tooltip': 1070,
  'toast': 1080
);

@function z($layer) {
  @return map-get($z-layers, $layer);
}

// Usage examples
.hero-title {
  font-size: responsive-font(24, 48);
}

.modal {
  z-index: z('modal');
}

.dropdown {
  z-index: z('dropdown');
}`,

    extends: `// _extends.scss
// Placeholder selectors for inheritance
%shadow-base {
  box-shadow: $shadow-md;
  transition: $transition-base;
  
  &:hover {
    box-shadow: $shadow-lg;
  }
}

%button-base {
  display: inline-flex;
  align-items: center;
  gap: $spacing-sm;
  padding: $spacing-sm $spacing-lg;
  border: none;
  border-radius: $border-radius-md;
  font-weight: 600;
  cursor: pointer;
  transition: $transition-fast;
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
}

%card-base {
  background: white;
  border-radius: $border-radius-lg;
  overflow: hidden;
}

// Using extends
.primary-button {
  @extend %button-base;
  background-color: $primary-color;
  color: white;
  
  &:hover {
    background-color: darken($primary-color, 10%);
  }
}

.secondary-button {
  @extend %button-base;
  background-color: $secondary-color;
  color: white;
}

.card {
  @extend %card-base;
  @extend %shadow-base;
}

.dashboard-card {
  @extend %card-base;
  border: 1px solid #e5e7eb;
}`,

    operators: `// _operators.scss
// Mathematical operations
.container {
  // Addition and subtraction
  width: 100% - 20px;
  padding: $spacing-base + $spacing-sm;
  
  // Multiplication
  margin: $spacing-unit * 3;
  
  // Division (must be wrapped in #{} when used as value)
  width: percentage(600px / 1200px); // 50%
  
  // Color operations
  background-color: $primary-color + #333;
  border-color: darken($primary-color, 20%);
}

// Conditional logic in SCSS
@mixin responsive-text($size) {
  @if $size == 'small' {
    font-size: $font-size-small;
  } @else if $size == 'medium' {
    font-size: $font-size-base;
  } @else if $size == 'large' {
    font-size: $font-size-large;
  } @else {
    font-size: $font-size-base;
  }
}

// Loops in SCSS
@for $i from 1 through 6 {
  h#{$i} {
    font-size: 2rem - ($i * 0.25rem);
  }
}

$colors: ('primary': $primary-color, 'secondary': $secondary-color, 'success': $success-color);

@each $name, $color in $colors {
  .btn-#{$name} {
    background-color: $color;
    
    &:hover {
      background-color: darken($color, 10%);
    }
  }
}

$sizes: 4, 8, 12, 16, 20, 24;
@each $size in $sizes {
  .m-#{$size} {
    margin: #{$size}px;
  }
  
  .p-#{$size} {
    padding: #{$size}px;
  }
}`,

    reactComponent: `// Button.module.scss
@import './variables';
@import './mixins';

.button {
  @extend %button-base;
  position: relative;
  overflow: hidden;
  
  &--primary {
    @include button-variant($primary-color);
  }
  
  &--secondary {
    @include button-variant($secondary-color);
  }
  
  &--outline {
    background: transparent;
    border: 2px solid $primary-color;
    color: $primary-color;
    
    &:hover {
      background: $primary-color;
      color: white;
    }
  }
  
  &--loading {
    cursor: wait;
    opacity: 0.7;
    
    .spinner {
      animation: spin 1s linear infinite;
    }
  }
  
  &--full-width {
    width: 100%;
    justify-content: center;
  }
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

// Button.jsx
import styles from './Button.module.scss';

function Button({ 
  children, 
  variant = 'primary', 
  isLoading = false, 
  fullWidth = false,
  ...props 
}) {
  const buttonClasses = [
    styles.button,
    styles[\`button--\${variant}\`],
    isLoading && styles['button--loading'],
    fullWidth && styles['button--full-width']
  ].filter(Boolean).join(' ');
  
  return (
    <button className={buttonClasses} disabled={isLoading} {...props}>
      {isLoading && <span className={styles.spinner} />}
      {children}
    </button>
  );
}

export default Button;`,

    globalStyles: `// global.scss
@import './variables';
@import './mixins';
@import './functions';

// Reset and base styles
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
  
  @include mobile {
    font-size: 14px;
  }
}

body {
  font-family: $font-family-base;
  color: #1f2937;
  background-color: #f9fafb;
  line-height: 1.5;
}

// Typography
h1, h2, h3, h4, h5, h6 {
  margin-bottom: $spacing-md;
  font-weight: 700;
  line-height: 1.2;
}

h1 { font-size: $font-size-xl * 1.5; }
h2 { font-size: $font-size-xl; }
h3 { font-size: $font-size-large; }
h4 { font-size: $font-size-base; }

// Links
a {
  color: $primary-color;
  text-decoration: none;
  transition: $transition-fast;
  
  &:hover {
    color: darken($primary-color, 10%);
    text-decoration: underline;
  }
}

// Utility classes
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 $spacing-lg;
  
  @include mobile {
    padding: 0 $spacing-md;
  }
}

.text-center { text-align: center; }
.text-right { text-align: right; }
.text-left { text-align: left; }

.mt-1 { margin-top: $spacing-xs; }
.mt-2 { margin-top: $spacing-sm; }
.mt-3 { margin-top: $spacing-md; }
.mt-4 { margin-top: $spacing-lg; }
.mt-5 { margin-top: $spacing-xl; }

.mb-1 { margin-bottom: $spacing-xs; }
.mb-2 { margin-bottom: $spacing-sm; }
.mb-3 { margin-bottom: $spacing-md; }
.mb-4 { margin-bottom: $spacing-lg; }
.mb-5 { margin-bottom: $spacing-xl; }

// Dark mode support
@media (prefers-color-scheme: dark) {
  body {
    background-color: #1f2937;
    color: #f9fafb;
  }
  
  .card {
    background-color: #374151;
  }
}`,

    viteConfig: `// vite.config.js (for Vite projects)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: \`@import "./src/styles/variables";\`,
        // For global variables available in all SCSS files
      }
    }
  }
})

// OR for Create React App (CRA) - no config needed!
// SCSS works out of the box after installing node-sass or sass

// Installation:
// npm install sass
// or
// yarn add sass

// Then rename .css files to .scss and start using SCSS features!`,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-6">
            <Palette className="w-5 h-5" />
            <span className="text-sm font-medium">CSS Preprocessor</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            Sass/SCSS in React
          </h1>
          <p className="text-xl opacity-95 max-w-2xl mx-auto">
            Write better CSS with variables, nesting, mixins, and more — supercharge your React styling!
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        
        {/* ── What is Sass ──────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>What is Sass/SCSS? 🤔</SectionHeading>
          
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-700 leading-relaxed mb-4">
              <strong className="text-gray-900">Sass</strong> (Syntactically Awesome Style Sheets) is a 
              <strong className="text-gray-900"> CSS preprocessor</strong> that adds powerful features like 
              variables, nesting, mixins, and functions to CSS. <strong className="text-gray-900">SCSS</strong> 
              (Sassy CSS) is the modern syntax that's fully compatible with regular CSS.
            </p>
            
            <div className="bg-pink-50 rounded-lg p-6 my-6 border border-pink-200">
              <h3 className="font-bold text-pink-900 mb-2 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Why use Sass in React?
              </h3>
              <ul className="text-pink-800 text-sm space-y-2">
                <li>✓ Write cleaner, more maintainable styles</li>
                <li>✓ Reuse styles with variables and mixins</li>
                <li>✓ Nest selectors to match component structure</li>
                <li>✓ Use math operations and functions</li>
                <li>✓ Import/export styles between files</li>
                <li>✓ Automatic vendor prefixing (with Autoprefixer)</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
              {[
                { emoji: "🎨", title: "Variables", desc: "Store and reuse colors, fonts, spacing" },
                { emoji: "🏗️", title: "Nesting", desc: "Write styles that mirror your HTML structure" },
                { emoji: "🔧", title: "Mixins", desc: "Create reusable style blocks" },
                { emoji: "📐", title: "Math", desc: "Calculate values dynamically" },
                { emoji: "📦", title: "Modules", desc: "Split styles into multiple files" },
                { emoji: "⚡", title: "Functions", desc: "Manipulate colors and values" },
              ].map((item) => (
                <div key={item.title} className="bg-gray-100 rounded-lg p-4 text-center hover:shadow-md transition-shadow">
                  <div className="text-3xl mb-2">{item.emoji}</div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Installation ──────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Installation & Setup 📦</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Adding Sass to your React project is simple. Choose your setup:
          </p>

          <CodeBlock
            id="installation"
            code={`// Create React App (CRA)
npm install sass
// or
yarn add sass

// After installation, rename .css files to .scss or .sass
// Everything works automatically!

// Vite
npm install sass -D

// Next.js
npm install sass

// Manual Webpack setup
npm install sass sass-loader -D

// Verify installation
npx sass --version`}
            label="Installation Commands"
            language="bash"
            {...cbp}
          />

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 my-4">
            <p className="text-green-800 text-sm flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <span>
                <strong className="font-semibold">Note:</strong> Create React App supports Sass out of the box! 
                Just install the <code className="bg-green-100 px-1 rounded">sass</code> package and rename your files 
                from <code>.css</code> to <code>.scss</code>. No extra configuration needed!
              </span>
            </p>
          </div>
        </section>

        {/* ── Variables ─────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>1. Variables — Store Your Design Tokens 🎨</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Variables let you store values like colors, fonts, and spacing for reuse throughout your styles.
          </p>

          <CodeBlock
            id="variables"
            code={scssExamples.variables}
            label="Variables Example"
            {...cbp}
          />

          <TipBox emoji="💡" title="Best Practice" bgColor="blue">
            Create a <code>_variables.scss</code> file to store all your design tokens. 
            Import it in other SCSS files with <code>@import './variables';</code>
          </TipBox>
        </section>

        {/* ── Nesting ───────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>2. Nesting — Cleaner Structure 🏗️</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Nesting allows you to write styles that mirror your HTML structure, making your code more readable.
          </p>

          <CodeBlock
            id="nesting"
            code={scssExamples.nesting}
            label="Nesting Example"
            {...cbp}
          />

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 my-4">
            <p className="text-yellow-800 text-sm">
              <strong className="font-semibold">⚠️ Caution:</strong> Don't nest too deeply! 
              Aim for 3-4 levels maximum. Deep nesting can make styles hard to maintain and 
              generate overly specific CSS selectors.
            </p>
          </div>
        </section>

        {/* ── Mixins ────────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>3. Mixins — Reusable Style Blocks 🔧</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Mixins are like functions for CSS — they let you create reusable groups of styles.
          </p>

          <CodeBlock
            id="mixins"
            code={scssExamples.mixins}
            label="Mixins Example"
            {...cbp}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
            <FeatureCard 
              icon="📱" 
              title="Responsive Mixins" 
              desc="Create breakpoint mixins for mobile-first responsive design"
              color="blue"
            />
            <FeatureCard 
              icon="🎯" 
              title="Button Variants" 
              desc="Generate multiple button styles from a single mixin"
              color="green"
            />
          </div>
        </section>

        {/* ── Functions ─────────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>4. Functions — Dynamic Values 📐</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Functions return values that can be used in your styles — great for calculations and color manipulation.
          </p>

          <CodeBlock
            id="functions"
            code={scssExamples.functions}
            label="Functions Example"
            {...cbp}
          />
        </section>

        {/* ── Extends/Inheritance ───────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>5. Extends — Share Styles 📋</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Use <code className="bg-gray-200 px-2 py-1 rounded text-sm">@extend</code> to share styles between selectors 
            (like inheritance in OOP).
          </p>

          <CodeBlock
            id="extends"
            code={scssExamples.extends}
            label="Extends Example"
            {...cbp}
          />

          <TipBox emoji="⚡" title="Pro Tip" bgColor="purple">
            Use <code>%placeholder</code> selectors (like <code>%button-base</code>) when you only want 
            the styles to be output when extended — they won't appear in the compiled CSS on their own!
          </TipBox>
        </section>

        {/* ── Operators & Control Flow ──────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>6. Operators & Control Flow 🔢</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Sass supports mathematical operations, conditionals, and loops for dynamic style generation.
          </p>

          <CodeBlock
            id="operators"
            code={scssExamples.operators}
            label="Operators & Loops Example"
            {...cbp}
          />
        </section>

        {/* ── Using in React Components ─────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Using SCSS in React Components ⚛️</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Here's how to use SCSS modules in your React components for scoped styling:
          </p>

          <CodeBlock
            id="react-component"
            code={scssExamples.reactComponent}
            label="React Component with SCSS Module"
            {...cbp}
          />

          <div className="bg-white rounded-lg border border-gray-200 p-6 my-6">
            <h3 className="font-bold text-gray-900 mb-4">🎨 Live Preview — SCSS Button Component</h3>
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <button className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors">
                  Primary Button
                </button>
                <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                  Secondary Button
                </button>
                <button className="px-4 py-2 bg-transparent border-2 border-pink-500 text-pink-500 rounded-lg hover:bg-pink-500 hover:text-white transition-colors">
                  Outline Button
                </button>
                <button className="px-4 py-2 bg-gray-500 text-white rounded-lg opacity-70 cursor-not-allowed" disabled>
                  Disabled Button
                </button>
              </div>
              <p className="text-xs text-gray-500">
                This is a visual demo — the actual SCSS styling would be handled by CSS modules!
              </p>
            </div>
          </div>
        </section>

        {/* ── Global Styles ─────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Global Styles & Imports 🌍</SectionHeading>
          
          <p className="text-gray-700 mb-4">
            Create a global SCSS file for your app-wide styles:
          </p>

          <CodeBlock
            id="global"
            code={scssExamples.globalStyles}
            label="Global SCSS Styles"
            {...cbp}
          />
        </section>

        {/* ── Configuration ─────────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Configuration & Optimization ⚙️</SectionHeading>
          
          <CodeBlock
            id="config"
            code={scssExamples.viteConfig}
            label="Build Tool Configuration"
            language="javascript"
            {...cbp}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-bold text-green-900 mb-2">✅ Best Practices</h3>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Use SCSS modules for component styles</li>
                <li>• Keep global styles minimal</li>
                <li>• Use variables for design tokens</li>
                <li>• Create utility mixins for common patterns</li>
                <li>• Follow BEM naming convention with nesting</li>
              </ul>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <h3 className="font-bold text-orange-900 mb-2">⚠️ Common Pitfalls</h3>
              <ul className="text-sm text-orange-800 space-y-1">
                <li>• Over-nesting (more than 3-4 levels)</li>
                <li>• Using @import too heavily (use @use instead)</li>
                <li>• Not using variables for repeated values</li>
                <li>• Creating too many mixins</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ── SCSS vs Regular CSS ───────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>SCSS vs Regular CSS ⚖️</SectionHeading>
          
          <div className="overflow-x-auto my-6">
            <table className="w-full text-sm border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">Feature</th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">SCSS ✅</th>
                  <th className="text-left px-4 py-3 font-bold text-gray-900">Regular CSS ❌</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  { feature: "Variables", scss: "✅ $primary-color", css: "⚠️ CSS Custom Properties (new)" },
                  { feature: "Nesting", scss: "✅ .parent { .child {} }", css: "❌ Not supported" },
                  { feature: "Mixins", scss: "✅ @mixin and @include", css: "❌ Not supported" },
                  { feature: "Functions", scss: "✅ darken(), lighten()", css: "⚠️ calc() only" },
                  { feature: "Loops", scss: "✅ @for, @each, @while", css: "❌ Not supported" },
                  { feature: "Conditionals", scss: "✅ @if, @else", css: "⚠️ @media queries only" },
                  { feature: "Imports", scss: "✅ @use, @forward", css: "⚠️ @import (deprecated)" },
                  { feature: "Math", scss: "✅ Full math support", css: "⚠️ calc() only" },
                ].map((row) => (
                  <tr key={row.feature} className="bg-white hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-700 font-medium">{row.feature}</td>
                    <td className="px-4 py-3 text-green-600 text-sm">{row.scss}</td>
                    <td className="px-4 py-3 text-red-600 text-sm">{row.css}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Migration Guide ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Migrating from CSS to SCSS 🔄</SectionHeading>
          
          <CodeBlock
            id="migration"
            code={`// Step 1: Install Sass
npm install sass

// Step 2: Rename your files
// App.css → App.scss
// Button.css → Button.scss
// styles.css → styles.scss

// Step 3: Update imports in JS
// Change this:
import './App.css';

// To this:
import './App.scss';

// Step 4: Start using SCSS features!

// Before (CSS)
.button {
  background-color: #ec4899;
  color: white;
  padding: 8px 16px;
  border-radius: 4px;
}
.button:hover {
  background-color: #db2777;
}

// After (SCSS)
.button {
  background-color: $primary-color;
  color: white;
  padding: $spacing-sm $spacing-md;
  border-radius: $border-radius-md;
  
  &:hover {
    background-color: darken($primary-color, 10%);
  }
}`}
            label="Migration Steps"
            {...cbp}
          />
        </section>

        {/* ── Advanced Patterns ─────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Advanced Patterns 🚀</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-900 rounded-lg p-5 text-white">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-pink-400" />
                The 7-1 Pattern
              </h3>
              <pre className="text-xs text-gray-300 font-mono">
{`styles/
  abstracts/
    _variables.scss
    _mixins.scss
    _functions.scss
  base/
    _reset.scss
    _typography.scss
  components/
    _button.scss
    _card.scss
    _modal.scss
  layout/
    _header.scss
    _footer.scss
    _grid.scss
  pages/
    _home.scss
    _about.scss
  themes/
    _dark.scss
    _light.scss
  vendors/
    _bootstrap.scss
  main.scss  // imports all`}
              </pre>
            </div>
            <div className="bg-gray-900 rounded-lg p-5 text-white">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-pink-400" />
                CSS-in-JS Alternative
              </h3>
              <p className="text-xs text-gray-300 mb-3">
                Compare SCSS modules with styled-components:
              </p>
              <pre className="text-xs text-gray-300 font-mono">
{`// SCSS Module
import styles from './Button.scss';
<button className={styles.button}>

// Styled Components
const Button = styled.button\`
  background: $primary-color;
\`;
<Button>Click</Button>`}
              </pre>
            </div>
          </div>
        </section>

        {/* ── Troubleshooting ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Troubleshooting 🔧</SectionHeading>
          
          <div className="space-y-4">
            {[
              {
                problem: "SCSS files not compiling",
                solution: "Make sure 'sass' is installed: npm list sass. Restart dev server.",
                icon: "🔴"
              },
              {
                problem: "Variables not working across files",
                solution: "Use @use instead of @import, or configure additionalData in Vite/webpack.",
                icon: "📦"
              },
              {
                problem: "Styles not updating in development",
                solution: "Clear browser cache, restart dev server, check for syntax errors.",
                icon: "🔄"
              },
              {
                problem: "CSS Modules not working with SCSS",
                solution: "Name files as .module.scss and import as import styles from './file.module.scss'",
                icon: "📁"
              },
              {
                problem: "Build failing with SCSS errors",
                solution: "Check for missing files, invalid SCSS syntax, or circular @imports.",
                icon: "⚠️"
              }
            ].map((item) => (
              <div key={item.problem} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <p className="font-bold text-gray-900 text-sm mb-1">❌ {item.problem}</p>
                    <p className="text-green-700 text-sm">✅ {item.solution}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Quick Reference ───────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
          
          <div className="bg-gray-900 rounded-lg p-6 text-white overflow-x-auto">
            <pre className="text-sm font-mono">
              <code className="text-gray-300">
{`// Variables
$primary: #ec4899;
$spacing: 1rem;

// Nesting
.parent {
  .child { }
  &:hover { }
}

// Mixins
@mixin flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
.component {
  @include flex-center;
}

// Functions
@function double($n) {
  @return $n * 2;
}
.width {
  width: double(10px);
}

// Extends
%shadow {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
.card {
  @extend %shadow;
}

// Operators
.container {
  width: 100% - 20px;
  margin: $spacing * 2;
}

// Conditionals
@if $theme == dark {
  background: black;
} @else {
  background: white;
}

// Loops
@for $i from 1 through 3 {
  .item-#{$i} { width: 100% / $i; }
}

// Imports
@use './variables' as *;
@forward './mixins';`}
              </code>
            </pre>
          </div>
        </section>

        {/* ── Popular SCSS Libraries ────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Popular SCSS Libraries 📚</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "Bootstrap 5", desc: "Uses SCSS for customization", url: "getbootstrap.com" },
              { name: "Bulma", desc: "Modern CSS framework written in SCSS", url: "bulma.io" },
              { name: "Foundation", desc: "Advanced responsive framework", url: "get.foundation" },
              { name: "Materialize", desc: "Material Design with SCSS", url: "materializecss.com" },
              { name: "Primer", desc: "GitHub's design system", url: "primer.style" },
              { name: "Carbon", desc: "IBM's design system", url: "carbondesignsystem.com" },
            ].map((lib) => (
              <div key={lib.name} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-gray-900">{lib.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{lib.desc}</p>
                <code className="text-xs text-pink-600 mt-2 block">{lib.url}</code>
              </div>
            ))}
          </div>
        </section>

        {/* ── Did You Know ───────────────────────────────────────────────────── */}
        <section className="mb-12">
          <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
              <CheckCircle className="w-5 h-5 mr-2 text-pink-500" />
              Did You Know?
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              {[
                "Sass was created in 2006 by Hampton Catlin and Natalie Weizenbaum",
                "Sass stands for 'Syntactically Awesome Style Sheets'",
                "There are two syntaxes: SCSS (CSS-like) and Sass (indented)",
                "Sass is the most popular CSS preprocessor, used by Bootstrap, Bulma, and many others",
                "Sass can be used with any frontend framework (React, Vue, Angular)",
                "The Sass compiler is written in Dart (formerly Ruby and C++)",
                "Sass variables are compiled at build time, CSS variables at runtime"
              ].map((fact) => (
                <li key={fact} className="flex items-start gap-2">
                  <span className="text-pink-500 font-bold">✓</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Practice Exercises ─────────────────────────────────────────────── */}
        <section className="mb-12">
          <SectionHeading>Practice Exercises 🎯</SectionHeading>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Exercise 1: Theme System",
                task: "Create SCSS variables and mixins for a light/dark theme system",
                difficulty: "Easy"
              },
              {
                title: "Exercise 2: Responsive Grid",
                task: "Build a 12-column grid system using SCSS loops and mixins",
                difficulty: "Medium"
              },
              {
                title: "Exercise 3: Button Library",
                task: "Create a comprehensive button component with 5+ variants using SCSS",
                difficulty: "Medium"
              },
              {
                title: "Exercise 4: Animation Mixins",
                task: "Write SCSS mixins for common animations (fade, slide, scale)",
                difficulty: "Medium"
              },
              {
                title: "Exercise 5: Design System",
                task: "Build a complete design system with SCSS maps and functions",
                difficulty: "Hard"
              },
              {
                title: "Exercise 6: CSS-in-JS Converter",
                task: "Create a script to convert styled-components to SCSS modules",
                difficulty: "Hard"
              }
            ].map((exercise) => (
              <div key={exercise.title} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 text-sm">{exercise.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded ${
                    exercise.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                    exercise.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {exercise.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{exercise.task}</p>
              </div>
            ))}
          </div>
          
          <TipBox emoji="💪" title="Pro Tip" bgColor="blue">
            Start by converting a small component from CSS to SCSS. Add variables for colors and spacing, 
            then try nesting and mixins. Build up gradually!
          </TipBox>
        </section>

        {/* ── Next Steps ─────────────────────────────────────────────────────── */}
        <section className="mb-8">
          <div className="bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-3">Master SCSS in React! 🚀</h2>
            <p className="mb-6 opacity-95">
              You now know how to use SCSS in React! Next, explore CSS Modules, 
              Styled Components, and Tailwind CSS for even more styling options.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a 
                href="https://sass-lang.com/documentation" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-pink-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Sass Documentation
                <ExternalLink className="w-4 h-4" />
              </a>
              <a 
                href="https://create-react-app.dev/docs/adding-a-sass-stylesheet" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-pink-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-pink-800 transition-colors"
              >
                <Code2 className="w-4 h-4" />
                CRA + Sass Guide
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ReactSassPage;