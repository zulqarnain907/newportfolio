import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────
type TabId =
  | "overview"
  | "setup"
  | "state"
  | "api"
  | "components"
  | "error"
  | "loading"
  | "complete";

interface Tab {
  id: TabId;
  label: string;
  icon: string;
}

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
}

interface SectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  badge?: string;
}

interface ConceptCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const TABS: Tab[] = [
  { id: "overview", label: "Overview", icon: "🗺️" },
  { id: "setup", label: "Project Setup", icon: "⚙️" },
  { id: "state", label: "State Management", icon: "🧠" },
  { id: "api", label: "API Calling", icon: "🌐" },
  { id: "components", label: "Components", icon: "🧩" },
  { id: "error", label: "Error Handling", icon: "🛡️" },
  { id: "loading", label: "Loading States", icon: "⏳" },
  { id: "complete", label: "Full App", icon: "🚀" },
];

// ─── Utility Components ───────────────────────────────────────────────────────
function CodeBlock({ code,  filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700/60 shadow-xl my-6">
      {filename && (
        <div className="flex items-center justify-between px-5 py-3 bg-slate-800 border-b border-slate-700/60">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
            </div>
            <span className="text-xs font-mono text-slate-400">{filename}</span>
          </div>
          <button
            onClick={handleCopy}
            className="text-xs text-slate-400 hover:text-cyan-400 transition-colors px-3 py-1 rounded-lg hover:bg-slate-700/60 font-mono"
          >
            {copied ? "✓ Copied!" : "Copy"}
          </button>
        </div>
      )}
      <div className="bg-slate-900/90 overflow-x-auto">
        <pre className="p-5 text-sm leading-relaxed font-mono text-slate-200">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}

function Section({ title, subtitle, children, badge }: SectionProps) {
  return (
    <div className="mb-14">
      <div className="mb-6">
        {badge && (
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 mb-3 tracking-wider uppercase">
            {badge}
          </span>
        )}
        <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
        {subtitle && <p className="text-slate-400 mt-2 leading-relaxed">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

function ConceptCard({ icon, title, description, color }: ConceptCardProps) {
  return (
    <div
      className={`rounded-2xl p-5 border bg-gradient-to-br ${color} hover:scale-[1.02] transition-transform duration-200 cursor-default`}
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-bold text-white mb-1.5">{title}</h3>
      <p className="text-sm text-slate-300 leading-relaxed">{description}</p>
    </div>
  );
}

function InfoBox({
  type,
  children,
}: {
  type: "tip" | "warning" | "info";
  children: React.ReactNode;
}) {
  const styles = {
    tip: "bg-emerald-500/10 border-emerald-500/30 text-emerald-300",
    warning: "bg-amber-500/10 border-amber-500/30 text-amber-300",
    info: "bg-blue-500/10 border-blue-500/30 text-blue-300",
  };
  const icons = { tip: "💡", warning: "⚠️", info: "ℹ️" };

  return (
    <div className={`rounded-xl p-4 border ${styles[type]} flex gap-3 my-4 text-sm leading-relaxed`}>
      <span className="text-lg shrink-0">{icons[type]}</span>
      <div>{children}</div>
    </div>
  );
}

function StepBadge({ n }: { n: number }) {
  return (
    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-cyan-500 text-white text-xs font-bold shrink-0">
      {n}
    </span>
  );
}

// ─── Tab Content ──────────────────────────────────────────────────────────────
function OverviewTab() {
  return (
    <div>
      <Section
        title="Build a Weather App – Full React Tutorial"
        subtitle="Master API calling, state management, error handling, and component design by building a real-world Weather Dashboard."
        badge="Introduction"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <ConceptCard
            icon="🌐"
            title="API Calling with fetch"
            description="Learn async/await, REST APIs, query params, and how to work with JSON responses from OpenWeatherMap."
            color="from-blue-900/50 to-slate-800/50 border-blue-700/40"
          />
          <ConceptCard
            icon="🧠"
            title="State Management"
            description="Master useState and useEffect hooks to manage weather data, loading states, and search input."
            color="from-purple-900/50 to-slate-800/50 border-purple-700/40"
          />
          <ConceptCard
            icon="🛡️"
            title="Error Handling"
            description="Handle API failures, invalid cities, network errors, and display friendly messages to users."
            color="from-rose-900/50 to-slate-800/50 border-rose-700/40"
          />
          <ConceptCard
            icon="🧩"
            title="Component Design"
            description="Break down complex UI into reusable, typed components with clean props interfaces."
            color="from-amber-900/50 to-slate-800/50 border-amber-700/40"
          />
        </div>

        <Section title="What You'll Build" badge="Preview">
          <div className="rounded-2xl border border-slate-700/60 overflow-hidden">
            <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-cyan-900 p-8 text-center">
              <div className="inline-block bg-white/10 backdrop-blur rounded-2xl p-6 text-left w-full max-w-sm mx-auto border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-cyan-400/20 flex items-center justify-center text-xl">
                    🌤️
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">New Delhi</div>
                    <div className="text-slate-400 text-xs">India • Updated now</div>
                  </div>
                </div>
                <div className="text-5xl font-bold text-white mb-1">34°C</div>
                <div className="text-slate-300 mb-4">Partly Cloudy</div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    ["💧", "60%", "Humidity"],
                    ["💨", "12 km/h", "Wind"],
                    ["👁️", "8 km", "Visibility"],
                  ].map(([icon, val, label]) => (
                    <div key={label} className="bg-white/5 rounded-xl p-2">
                      <div className="text-lg">{icon}</div>
                      <div className="text-white text-xs font-semibold">{val}</div>
                      <div className="text-slate-400 text-[10px]">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-slate-800/80 px-5 py-3 text-center text-xs text-slate-400">
              Final result — Weather Dashboard with live API data
            </div>
          </div>
        </Section>

        <Section title="Prerequisites" badge="Before You Start">
          <ul className="space-y-2">
            {[
              "Basic React knowledge (JSX, props)",
              "JavaScript ES6+ (arrow functions, destructuring, template literals)",
              "Node.js ≥ 18 and npm installed",
              "A free OpenWeatherMap API key (sign up at openweathermap.org)",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate-300 text-sm">
                <span className="text-cyan-400 mt-0.5">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </Section>
      </Section>
    </div>
  );
}

function SetupTab() {
  return (
    <div>
      <Section
        title="Project Setup"
        subtitle="Create a new Vite + React + TypeScript project with Tailwind CSS configured."
        badge="Step 1"
      >
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <StepBadge n={1} />
              <h3 className="font-semibold text-white">Create the project with Vite</h3>
            </div>
            <CodeBlock
              filename="Terminal"
              code={`npm create vite@latest weather-app -- --template react-ts
cd weather-app
npm install`}
              language="bash"
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-3">
              <StepBadge n={2} />
              <h3 className="font-semibold text-white">Install Tailwind CSS</h3>
            </div>
            <CodeBlock
              filename="Terminal"
              code={`npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p`}
              language="bash"
            />
            <CodeBlock
              filename="tailwind.config.js"
              code={`/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`}
            />
            <CodeBlock
              filename="src/index.css"
              code={`@tailwind base;
@tailwind components;
@tailwind utilities;`}
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-3">
              <StepBadge n={3} />
              <h3 className="font-semibold text-white">Setup Environment Variables</h3>
            </div>
            <InfoBox type="warning">
              Never commit your API key to Git! Always use <code>.env</code> files and add them to <code>.gitignore</code>.
            </InfoBox>
            <CodeBlock
              filename=".env"
              code={`VITE_WEATHER_API_KEY=your_openweathermap_api_key_here`}
            />
            <CodeBlock
              filename=".gitignore"
              code={`node_modules
dist
.env
.env.local`}
            />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-3">
              <StepBadge n={4} />
              <h3 className="font-semibold text-white">Project File Structure</h3>
            </div>
            <CodeBlock
              filename="Project Structure"
              code={`weather-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── WeatherCard.tsx
│   │   ├── WeatherDetail.tsx
│   │   └── LoadingSpinner.tsx
│   ├── hooks/
│   │   └── useWeather.ts       ← Custom hook for API logic
│   ├── types/
│   │   └── weather.ts          ← TypeScript interfaces
│   ├── utils/
│   │   └── api.ts              ← API helper functions
│   ├── App.tsx
│   └── main.tsx
├── .env
├── tailwind.config.js
└── package.json`}
            />
          </div>
        </div>
      </Section>
    </div>
  );
}

function StateTab() {
  return (
    <div>
      <Section
        title="State Management with Hooks"
        subtitle="Learn how to manage complex application state using useState and useEffect."
        badge="Step 2"
      >
        <Section title="Understanding useState" badge="Core Concept">
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            <code className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-400">useState</code> returns
            a tuple: <strong className="text-white">[currentValue, setterFunction]</strong>. When the setter is called,
            React re-renders the component with the new value.
          </p>
          <CodeBlock
            filename="src/types/weather.ts"
            code={`// First, define our TypeScript types
export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
}

export interface AppState {
  weather: WeatherData | null;
  loading: boolean;
  error: string | null;
  query: string;
}`}
          />
          <CodeBlock
            filename="src/App.tsx – State Setup"
            code={`import { useState } from "react";
import type { WeatherData } from "./types/weather";

function App() {
  // 🧠 Individual state slices — each useState manages one piece of state
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  // Reading state — just use the variable
  console.log(weather?.temperature); // WeatherData | null

  // Updating state — call the setter with new value
  setLoading(true);        // boolean
  setError("City not found"); // string | null
  setWeather(null);           // WeatherData | null

  // Functional update — when new state depends on old state
  setQuery(prev => prev.trim());

  return <div>...</div>;
}`}
          />
        </Section>

        <Section title="Understanding useEffect" badge="Side Effects">
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            <code className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-400">useEffect</code> runs
            side effects after render. The dependency array controls <em className="text-white">when</em> it re-runs.
          </p>
          <CodeBlock
            filename="src/App.tsx – useEffect Patterns"
            code={`import { useState, useEffect } from "react";

function App() {
  const [query, setQuery] = useState("New Delhi");
  const [weather, setWeather] = useState(null);

  // ✅ Runs ONCE on mount (empty dependency array)
  useEffect(() => {
    console.log("Component mounted!");
    fetchWeather("New Delhi"); // Load default city
  }, []);

  // ✅ Runs whenever 'query' changes
  useEffect(() => {
    if (query.length < 2) return; // Guard clause
    const timer = setTimeout(() => {
      fetchWeather(query); // Debounced search
    }, 500);

    // Cleanup function — cancels timer if query changes again
    return () => clearTimeout(timer);
  }, [query]); // <-- dependency array

  // ✅ Cleanup: abort fetch if component unmounts
  useEffect(() => {
    const controller = new AbortController();

    fetch(\`/api/weather?city=\${query}\`, {
      signal: controller.signal
    })
      .then(res => res.json())
      .then(setWeather);

    return () => controller.abort(); // Cancel on cleanup
  }, [query]);

  return <div>...</div>;
}`}
          />
          <InfoBox type="tip">
            The cleanup function returned from <code>useEffect</code> is key — it prevents memory leaks when components unmount or re-render before async operations complete.
          </InfoBox>
        </Section>

        <Section title="Custom Hook Pattern" badge="Best Practice">
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            Extract related state + effects into a custom hook to keep your components clean and logic reusable.
          </p>
          <CodeBlock
            filename="src/hooks/useWeather.ts"
            code={`import { useState, useCallback } from "react";
import type { WeatherData } from "../types/weather";
import { fetchWeatherData } from "../utils/api";

// 🎣 Custom hook — encapsulates all weather-related state & logic
export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // useCallback memoizes the function — prevents unnecessary re-renders
  const search = useCallback(async (city: string) => {
    if (!city.trim()) return;

    setLoading(true);   // Show spinner
    setError(null);     // Clear previous errors

    try {
      const data = await fetchWeatherData(city);
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setWeather(null); // Clear stale data on error
    } finally {
      setLoading(false); // Always hide spinner
    }
  }, []);

  return { weather, loading, error, search };
}

// 🏠 In App.tsx, usage becomes beautifully clean:
// const { weather, loading, error, search } = useWeather();`}
          />
        </Section>
      </Section>
    </div>
  );
}

function ApiTab() {
  return (
    <div>
      <Section
        title="API Calling with fetch"
        subtitle="Learn to call REST APIs using async/await, handle responses, and work with query parameters."
        badge="Step 3"
      >
        <Section title="The OpenWeatherMap API" badge="API Basics">
          <InfoBox type="info">
            We'll use the <strong>OpenWeatherMap Current Weather API</strong>. The base URL is{" "}
            <code>https://api.openweathermap.org/data/2.5/weather</code>.
          </InfoBox>
          <CodeBlock
            filename="API URL Structure"
            code={`// Base URL + Query Parameters
https://api.openweathermap.org/data/2.5/weather
  ?q=New Delhi          ← city name
  &units=metric         ← celsius (use 'imperial' for fahrenheit)
  &appid=YOUR_API_KEY   ← your secret key

// Full example:
https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&appid=abc123`}
          />
        </Section>

        <Section title="Building the API Utility" badge="Implementation">
          <CodeBlock
            filename="src/utils/api.ts"
            code={`import type { WeatherData } from "../types/weather";

// Read from environment variable (set in .env file)
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// Raw API response shape (matches OpenWeatherMap's JSON)
interface OWMResponse {
  name: string;
  sys: { country: string };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{ description: string; icon: string }>;
  wind: { speed: number };
  visibility: number;
}

export async function fetchWeatherData(city: string): Promise<WeatherData> {
  // Build URL with URLSearchParams (handles encoding automatically)
  const params = new URLSearchParams({
    q: city,
    units: "metric",
    appid: API_KEY,
  });

  // 1️⃣ Make the HTTP request
  const response = await fetch(\`\${BASE_URL}/weather?\${params}\`);

  // 2️⃣ Check HTTP status BEFORE parsing JSON
  if (!response.ok) {
    // 404 = city not found, 401 = invalid API key
    if (response.status === 404) {
      throw new Error(\`City "\${city}" not found. Check the spelling.\`);
    }
    if (response.status === 401) {
      throw new Error("Invalid API key. Check your .env file.");
    }
    throw new Error(\`API error: \${response.status} \${response.statusText}\`);
  }

  // 3️⃣ Parse JSON response
  const raw: OWMResponse = await response.json();

  // 4️⃣ Transform API shape → our app's shape
  return {
    city: raw.name,
    country: raw.sys.country,
    temperature: Math.round(raw.main.temp),
    feelsLike: Math.round(raw.main.feels_like),
    description: raw.weather[0].description,
    icon: \`https://openweathermap.org/img/wn/\${raw.weather[0].icon}@2x.png\`,
    humidity: raw.main.humidity,
    windSpeed: raw.wind.speed,
    visibility: Math.round(raw.visibility / 1000), // metres → km
    pressure: raw.main.pressure,
  };
}

// Bonus: Fetch weather by coordinates (geolocation)
export async function fetchWeatherByCoords(
  lat: number,
  lon: number
): Promise<WeatherData> {
  const params = new URLSearchParams({
    lat: lat.toString(),
    lon: lon.toString(),
    units: "metric",
    appid: API_KEY,
  });

  const response = await fetch(\`\${BASE_URL}/weather?\${params}\`);
  if (!response.ok) throw new Error("Failed to fetch weather by location.");

  const raw: OWMResponse = await response.json();
  return {
    city: raw.name,
    country: raw.sys.country,
    temperature: Math.round(raw.main.temp),
    feelsLike: Math.round(raw.main.feels_like),
    description: raw.weather[0].description,
    icon: \`https://openweathermap.org/img/wn/\${raw.weather[0].icon}@2x.png\`,
    humidity: raw.main.humidity,
    windSpeed: raw.wind.speed,
    visibility: Math.round(raw.visibility / 1000),
    pressure: raw.main.pressure,
  };
}`}
          />
          <InfoBox type="tip">
            Always check <code>response.ok</code> before calling <code>response.json()</code>. A failed API call still returns a response object — but <code>ok</code> will be <code>false</code>.
          </InfoBox>
        </Section>

        <Section title="async/await vs .then()" badge="Syntax Comparison">
          <CodeBlock
            filename="Both styles — pick one and be consistent"
            code={`// ✅ Modern: async/await — reads like synchronous code
async function fetchWeather(city: string) {
  try {
    const response = await fetch(\`/api/weather?city=\${city}\`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Fetch failed:", error);
  }
}

// 🔁 Classic: Promise chain — same behavior
function fetchWeatherOld(city: string) {
  return fetch(\`/api/weather?city=\${city}\`)
    .then(response => response.json())
    .then(data => data)
    .catch(error => console.error("Fetch failed:", error));
}`}
          />
        </Section>
      </Section>
    </div>
  );
}

function ComponentsTab() {
  return (
    <div>
      <Section
        title="Building Reusable Components"
        subtitle="Decompose your UI into typed, focused components with clean props interfaces."
        badge="Step 4"
      >
        <Section title="SearchBar Component" badge="Component 1">
          <CodeBlock
            filename="src/components/SearchBar.tsx"
            code={`import { useState, type FormEvent, type KeyboardEvent } from "react";

interface SearchBarProps {
  onSearch: (city: string) => void;  // callback from parent
  loading: boolean;
}

export function SearchBar({ onSearch, loading }: SearchBarProps) {
  const [input, setInput] = useState("");

  // Handle form submit (Enter key or button click)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); // prevent page reload
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-lg mx-auto">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search city... e.g. Mumbai"
        disabled={loading}
        className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20
                   text-white placeholder-white/40 focus:outline-none
                   focus:ring-2 focus:ring-cyan-400 focus:border-transparent
                   disabled:opacity-50 transition-all"
      />
      <button
        type="submit"
        disabled={loading || !input.trim()}
        className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400
                   text-white font-semibold transition-colors
                   disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "..." : "Search"}
      </button>
    </form>
  );
}`}
          />
        </Section>

        <Section title="WeatherCard Component" badge="Component 2">
          <CodeBlock
            filename="src/components/WeatherCard.tsx"
            code={`import type { WeatherData } from "../types/weather";

interface WeatherCardProps {
  data: WeatherData;
}

export function WeatherCard({ data }: WeatherCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20
                    shadow-2xl max-w-md w-full mx-auto">
      {/* Location */}
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white">
          {data.city}
          <span className="text-lg font-normal text-white/60 ml-2">{data.country}</span>
        </h2>
        <p className="text-white/50 text-sm mt-1 capitalize">{data.description}</p>
      </div>

      {/* Main Temperature */}
      <div className="flex items-center gap-4 mb-8">
        <img
          src={data.icon}
          alt={data.description}
          className="w-20 h-20"
        />
        <div>
          <div className="text-7xl font-bold text-white leading-none">
            {data.temperature}°
          </div>
          <div className="text-white/50 text-sm mt-1">
            Feels like {data.feelsLike}°C
          </div>
        </div>
      </div>

      {/* Detail Grid */}
      <div className="grid grid-cols-2 gap-3">
        <WeatherDetail icon="💧" label="Humidity" value={\`\${data.humidity}%\`} />
        <WeatherDetail icon="💨" label="Wind" value={\`\${data.windSpeed} m/s\`} />
        <WeatherDetail icon="👁️" label="Visibility" value={\`\${data.visibility} km\`} />
        <WeatherDetail icon="🌡️" label="Pressure" value={\`\${data.pressure} hPa\`} />
      </div>
    </div>
  );
}`}
          />
        </Section>

        <Section title="WeatherDetail Component" badge="Component 3">
          <CodeBlock
            filename="src/components/WeatherDetail.tsx"
            code={`interface WeatherDetailProps {
  icon: string;
  label: string;
  value: string;
}

// Small, focused, single-responsibility component
export function WeatherDetail({ icon, label, value }: WeatherDetailProps) {
  return (
    <div className="bg-white/5 rounded-2xl p-4 flex items-center gap-3
                    hover:bg-white/10 transition-colors">
      <span className="text-2xl">{icon}</span>
      <div>
        <div className="text-white/50 text-xs uppercase tracking-wider">{label}</div>
        <div className="text-white font-semibold">{value}</div>
      </div>
    </div>
  );
}`}
          />
        </Section>
      </Section>
    </div>
  );
}

function ErrorTab() {
  return (
    <div>
      <Section
        title="Error Handling"
        subtitle="Build resilient apps by handling API failures, validation errors, and network issues gracefully."
        badge="Step 5"
      >
        <Section title="Error Types to Handle" badge="Taxonomy">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {[
              ["404", "City Not Found", "User typed an invalid city name"],
              ["401", "Unauthorized", "Invalid or missing API key"],
              ["429", "Rate Limited", "Too many requests to the API"],
              ["Network", "No Internet", "Device is offline"],
            ].map(([code, title, desc]) => (
              <div key={code} className="rounded-xl p-4 bg-rose-900/20 border border-rose-800/40">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono bg-rose-800/50 text-rose-300 px-2 py-0.5 rounded">
                    {code}
                  </span>
                  <span className="font-semibold text-white text-sm">{title}</span>
                </div>
                <p className="text-slate-400 text-xs">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Comprehensive Error Handling" badge="Implementation">
          <CodeBlock
            filename="src/utils/api.ts – error handling"
            code={`// Custom error class for better categorization
export class WeatherError extends Error {
  constructor(
    message: string,
    public code: "NOT_FOUND" | "UNAUTHORIZED" | "RATE_LIMIT" | "NETWORK" | "UNKNOWN"
  ) {
    super(message);
    this.name = "WeatherError";
  }
}

export async function fetchWeatherData(city: string): Promise<WeatherData> {
  // Input validation BEFORE hitting the API
  if (!city.trim()) {
    throw new WeatherError("Please enter a city name.", "NOT_FOUND");
  }

  try {
    const params = new URLSearchParams({ q: city, units: "metric", appid: API_KEY });
    const response = await fetch(\`\${BASE_URL}/weather?\${params}\`);

    // Handle specific HTTP error codes
    if (!response.ok) {
      switch (response.status) {
        case 404:
          throw new WeatherError(
            \`"\${city}" not found. Try a different spelling.\`,
            "NOT_FOUND"
          );
        case 401:
          throw new WeatherError(
            "Invalid API key. Check your .env file.",
            "UNAUTHORIZED"
          );
        case 429:
          throw new WeatherError(
            "Too many requests. Please wait a moment.",
            "RATE_LIMIT"
          );
        default:
          throw new WeatherError(
            \`Server error (\${response.status}). Try again later.\`,
            "UNKNOWN"
          );
      }
    }

    const data = await response.json();
    return transformData(data);

  } catch (err) {
    // Re-throw our custom errors
    if (err instanceof WeatherError) throw err;

    // Network error (TypeError: Failed to fetch)
    if (err instanceof TypeError) {
      throw new WeatherError(
        "Network error. Check your internet connection.",
        "NETWORK"
      );
    }

    throw new WeatherError("An unexpected error occurred.", "UNKNOWN");
  }
}`}
          />
          <CodeBlock
            filename="src/components/ErrorMessage.tsx"
            code={`interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-6 text-center max-w-md mx-auto">
      <div className="text-4xl mb-3">⚠️</div>
      <h3 className="font-semibold text-rose-300 mb-2">Something went wrong</h3>
      <p className="text-slate-400 text-sm mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30
                     text-rose-300 text-sm font-medium transition-colors"
        >
          Try again
        </button>
      )}
    </div>
  );
}`}
          />
        </Section>
      </Section>
    </div>
  );
}

function LoadingTab() {
  return (
    <div>
      <Section
        title="Loading States & UX"
        subtitle="Show users what's happening with skeletons, spinners, and optimistic UI patterns."
        badge="Step 6"
      >
        <Section title="Loading Spinner" badge="Component">
          <CodeBlock
            filename="src/components/LoadingSpinner.tsx"
            code={`export function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      {/* CSS animation spinner */}
      <div className="w-12 h-12 rounded-full border-4 border-white/20
                      border-t-cyan-400 animate-spin" />
      <p className="text-white/50 text-sm">Fetching weather data...</p>
    </div>
  );
}

// Alternative: Skeleton loading (better UX for known layout)
export function WeatherCardSkeleton() {
  return (
    <div className="bg-white/10 rounded-3xl p-8 max-w-md w-full mx-auto animate-pulse">
      {/* Skeleton mimics the WeatherCard layout */}
      <div className="h-8 bg-white/10 rounded-xl w-48 mb-2" />
      <div className="h-4 bg-white/10 rounded w-24 mb-8" />
      <div className="flex gap-4 mb-8">
        <div className="w-20 h-20 bg-white/10 rounded-2xl" />
        <div className="space-y-2">
          <div className="h-16 bg-white/10 rounded-xl w-32" />
          <div className="h-4 bg-white/10 rounded w-24" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-16 bg-white/10 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}`}
          />
        </Section>

        <Section title="Conditional Rendering Patterns" badge="Pattern">
          <CodeBlock
            filename="src/App.tsx – conditional rendering"
            code={`function App() {
  const { weather, loading, error, search } = useWeather();

  // Pattern 1: Render different states with early returns
  const renderContent = () => {
    if (loading) return <LoadingSpinner />;
    if (error)   return <ErrorMessage message={error} onRetry={() => search("New Delhi")} />;
    if (weather) return <WeatherCard data={weather} />;
    return <EmptyState />; // Initial state before first search
  };

  // Pattern 2: Inline ternary (for simpler cases)
  return (
    <main>
      <SearchBar onSearch={search} loading={loading} />

      {/* Short-circuit rendering */}
      {loading && <LoadingSpinner />}
      {error && !loading && <ErrorMessage message={error} />}
      {weather && !loading && !error && <WeatherCard data={weather} />}

      {/* Or with a helper function (cleaner for complex logic) */}
      {renderContent()}
    </main>
  );
}`}
          />
          <InfoBox type="tip">
            Skeleton loaders beat spinners for UX — they show users exactly what's loading and prevent layout shift when content appears.
          </InfoBox>
        </Section>
      </Section>
    </div>
  );
}

function CompleteTab() {
  return (
    <div>
      <Section
        title="Complete Application"
        subtitle="The full, production-ready Weather App combining everything you've learned."
        badge="Final Step"
      >
        <CodeBlock
          filename="src/App.tsx – Complete Application"
          code={`import { useState, useEffect } from "react";
import { SearchBar } from "./components/SearchBar";
import { WeatherCard } from "./components/WeatherCard";
import { ErrorMessage } from "./components/ErrorMessage";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { useWeather } from "./hooks/useWeather";

export default function App() {
  const { weather, loading, error, search } = useWeather();
  const [lastSearched, setLastSearched] = useState<string[]>([]);

  // Load default city on mount
  useEffect(() => {
    search("New Delhi");
  }, []);

  const handleSearch = (city: string) => {
    search(city);
    // Track recent searches (keep last 5)
    setLastSearched(prev => [city, ...prev.filter(c => c !== city)].slice(0, 5));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-slate-900 to-cyan-950
                    flex flex-col items-center justify-start p-6 pt-16">
      {/* Header */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold text-white mb-2">
          🌤️ Weather App
        </h1>
        <p className="text-slate-400 text-sm">
          Real-time weather data powered by OpenWeatherMap
        </p>
      </header>

      {/* Search */}
      <SearchBar onSearch={handleSearch} loading={loading} />

      {/* Recent Searches */}
      {lastSearched.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {lastSearched.map(city => (
            <button
              key={city}
              onClick={() => handleSearch(city)}
              className="px-3 py-1.5 rounded-full text-xs text-white/60 bg-white/5
                         hover:bg-white/10 hover:text-white border border-white/10 transition-all"
            >
              {city}
            </button>
          ))}
        </div>
      )}

      {/* Content Area */}
      <div className="mt-10 w-full max-w-md">
        {loading && <LoadingSpinner />}

        {error && !loading && (
          <ErrorMessage
            message={error}
            onRetry={() => search("New Delhi")}
          />
        )}

        {weather && !loading && !error && (
          <WeatherCard data={weather} />
        )}

        {!weather && !loading && !error && (
          <div className="text-center text-white/30 py-16">
            <div className="text-5xl mb-4">🔍</div>
            <p>Search for a city to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}`}
        />

        <CodeBlock
          filename="src/hooks/useWeather.ts – Complete Hook"
          code={`import { useState, useCallback } from "react";
import type { WeatherData } from "../types/weather";
import { fetchWeatherData } from "../utils/api";

export function useWeather() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (city: string) => {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchWeatherData(city);
      setWeather(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setError(message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, loading, error, search };
}`}
        />

        <div className="rounded-2xl bg-gradient-to-br from-emerald-900/40 to-slate-800/40 border border-emerald-700/40 p-6 mt-6">
          <h3 className="font-bold text-emerald-300 text-lg mb-4">🎉 Concepts Mastered</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "✅ useState for reactive data",
              "✅ useEffect for side effects",
              "✅ Custom hooks for logic reuse",
              "✅ async/await with fetch",
              "✅ REST API integration",
              "✅ URLSearchParams for query strings",
              "✅ TypeScript interfaces",
              "✅ Error handling patterns",
              "✅ Loading & skeleton states",
              "✅ Component decomposition",
              "✅ Environment variables",
              "✅ Conditional rendering",
            ].map((item) => (
              <div key={item} className="text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>

        <Section title="Next Steps" badge="Keep Learning">
          <div className="space-y-3">
            {[
              ["🌍", "Geolocation API", "Auto-detect user location with navigator.geolocation"],
              ["📅", "5-Day Forecast", "Add the /forecast endpoint to show future weather"],
              ["🌙", "Dark/Light Mode", "useContext + localStorage for theme persistence"],
              ["♾️", "React Query", "Replace manual loading/error state with TanStack Query"],
              ["🗺️", "Search Autocomplete", "Debounce + city suggestions with a geocoding API"],
            ].map(([icon, title, desc]) => (
              <div key={title} className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                <span className="text-2xl">{icon}</span>
                <div>
                  <div className="font-semibold text-white text-sm">{title}</div>
                  <div className="text-slate-400 text-xs mt-0.5">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </Section>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function WeatherAppProjectPage() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const tabContent: Record<TabId, React.ReactNode> = {
    overview: <OverviewTab />,
    setup: <SetupTab />,
    state: <StateTab />,
    api: <ApiTab />,
    components: <ComponentsTab />,
    error: <ErrorTab />,
    loading: <LoadingTab />,
    complete: <CompleteTab />,
  };

  return (
    <div
      className="min-h-screen text-slate-100"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0c1a2e 100%)",
        fontFamily: "'Fira Code', 'JetBrains Mono', 'Courier New', monospace",
      }}
    >
      {/* Top Header */}
      <div className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-4 py-4">
            <div className="text-2xl">🌤️</div>
            <div>
              <h1 className="font-bold text-white text-base leading-tight">
                Weather App Tutorial
              </h1>
              <p className="text-slate-500 text-xs">
                React + TypeScript + Tailwind CSS + REST APIs
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="text-xs bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 px-2 py-1 rounded-full">
                Beginner → Intermediate
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium rounded-t-lg whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-slate-800 text-white border-t border-l border-r border-slate-700/60"
                    : "text-slate-500 hover:text-slate-300 hover:bg-slate-800/40"
                }`}
              >
                <span>{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        {tabContent[activeTab]}
      </div>
    </div>
  );
}