import { useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  ChevronRight,
  ChevronLeft,
  Menu,
  Home,
  Book,
  Play,
  CheckCircle,
  ArrowRight,
  ExternalLink,
  Copy,
  Check,
  X,
  Code2,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#00ADD8"; // Go's signature blue

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Go Tutorial",
    items: [
      "Go HOME",
      "Go Introduction",
      "Go Installation",
      "Go Syntax",
      "Go Variables",
      "Go Constants",
      "Go Data Types",
      "Go Output Functions",
      "Go Comments",
      "Go Operators",
      "Go If-Else",
      "Go Switch",
      "Go Loops",
      "Go Arrays",
      "Go Slices",
      "Go Maps",
      "Go Structs",
      "Go Functions",
      "Go Multiple Returns",
      "Go Named Returns",
      "Go Variadic Functions",
      "Go Defer",
      "Go Pointers",
      "Go Methods",
      "Go Interfaces",
      "Go Error Handling",
      "Go Goroutines",
      "Go Channels",
      "Go Select",
      "Go Packages",
      "Go Modules",
    ],
  },
  {
    title: "Go Standard Library",
    items: [
      "fmt Package",
      "strings Package",
      "strconv Package",
      "math Package",
      "time Package",
      "json Package",
      "http Package",
      "io Package",
      "os Package",
      "filepath Package",
      "regexp Package",
      "sync Package",
    ],
  },
  {
    title: "Go References",
    items: [
      "Go Keywords",
      "Go Built-in Functions",
      "Go Standard Library",
      "Go Commands",
      "Go Tools",
    ],
  },
  {
    title: "Go Examples",
    items: [
      "Go Examples",
      "Go Playground",
      "Go Quiz",
      "Go Exercises",
      "Go Certificate",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeVariables = `// Variable declaration with var
var name string = "Alice"
var age int = 25

// Type inference (Go figures it out)
var city = "Berlin"  // string
var score = 100      // int

// Short declaration (inside functions only)
message := "Hello, Go!"
count := 42

// Multiple variables
var x, y int = 10, 20
a, b := "hello", true

// Zero values (default values)
var num int       // 0
var text string   // ""
var flag bool     // false`;

const codeConstants = `// Constants with const (cannot change)
const pi = 3.14159
const appName = "MyApp"

// Typed constant
const year int = 2024

// Multiple constants
const (
    statusOK = 200
    statusNotFound = 404
)

// Iota - auto-incrementing constants
const (
    Monday = iota + 1  // 1
    Tuesday            // 2
    Wednesday          // 3
    Thursday           // 4
    Friday             // 5
)`;

const codeDataTypes = `// Basic types
var isActive bool = true
var count int = 42
var price float64 = 19.99
var name string = "Gopher"

// Integer variations
var small int8 = 127      // -128 to 127
var medium int32 = 100000 // -2B to 2B
var big int64 = 9999999999

// Unsigned integers
var positive uint = 100    // only positive

// Byte (alias for uint8)
var letter byte = 'A'

// Rune (alias for int32, for Unicode)
var symbol rune = '©'

// Default values demonstration
var (
    defaultInt int     // 0
    defaultFloat float64 // 0.0
    defaultBool bool    // false
    defaultString string // ""
)`;

const codeControlFlow = `// If-else statement
age := 18

if age >= 18 {
    fmt.Println("You are an adult")
} else if age >= 13 {
    fmt.Println("You are a teenager")
} else {
    fmt.Println("You are a child")
}

// If with short statement (variable scoped to if)
if score := calculateScore(); score > 90 {
    fmt.Println("Excellent!", score)
}

// Switch statement (no break needed!)
day := "Monday"

switch day {
case "Monday":
    fmt.Println("Start of work week")
case "Friday":
    fmt.Println("TGIF!")
default:
    fmt.Println("Midweek")
}

// Switch with multiple values
switch day {
case "Saturday", "Sunday":
    fmt.Println("Weekend!")
default:
    fmt.Println("Weekday")
}

// Switch without expression (clean if-else chain)
score := 85
switch {
case score >= 90:
    fmt.Println("A grade")
case score >= 80:
    fmt.Println("B grade")
case score >= 70:
    fmt.Println("C grade")
default:
    fmt.Println("Need improvement")
}`;

const codeLoops = `// Go only has 'for' loop (no while or do-while)

// Traditional for loop
for i := 0; i < 5; i++ {
    fmt.Println("Count:", i)
}

// While-style loop
count := 0
for count < 5 {
    fmt.Println("Count:", count)
    count++
}

// Infinite loop (break to exit)
sum := 0
for {
    if sum > 100 {
        break
    }
    sum += 10
}

// Range loop (iterate over arrays, slices, maps)
numbers := []int{10, 20, 30, 40}
for index, value := range numbers {
    fmt.Printf("Index: %d, Value: %d\n", index, value)
}

// Range with index only
for i := range numbers {
    fmt.Println("Index:", i)
}

// Range with value only (use underscore for index)
for _, value := range numbers {
    fmt.Println("Value:", value)
}

// Range over map
colors := map[string]string{"red": "#FF0000", "blue": "#0000FF"}
for key, value := range colors {
    fmt.Printf("%s -> %s\n", key, value)
}`;

const codeArrays = `// Arrays have fixed size
var fruits [3]string
fruits[0] = "Apple"
fruits[1] = "Banana"
fruits[2] = "Orange"

// Array literal
numbers := [5]int{1, 2, 3, 4, 5}

// Let compiler count
colors := [...]string{"Red", "Green", "Blue"}

// Multi-dimensional array
matrix := [2][3]int{
    {1, 2, 3},
    {4, 5, 6},
}

// Array length
fmt.Println(len(fruits))  // 3

// Arrays are values (copied, not referenced)
original := [3]int{1, 2, 3}
copy := original
copy[0] = 99
fmt.Println(original[0])  // 1 (unchanged!)`;

const codeSlices = `// Slices are dynamic arrays (more common than arrays)
var numbers []int  // nil slice
numbers = append(numbers, 1)
numbers = append(numbers, 2, 3, 4)

// Slice literal
fruits := []string{"Apple", "Banana", "Orange"}

// Make slice with length and capacity
slice := make([]int, 5, 10)  // length 5, capacity 10

// Slice from array
arr := [5]int{1, 2, 3, 4, 5}
slice1 := arr[1:4]  // [2, 3, 4]

// Slice operations
nums := []int{1, 2, 3, 4, 5}
nums = append(nums, 6)           // add element
nums = append(nums, 7, 8, 9)     // add multiple
nums = nums[:len(nums)-1]        // remove last element

// Copy slices
src := []int{1, 2, 3}
dst := make([]int, len(src))
copy(dst, src)

// Slices are references (changes affect original)
original := []int{1, 2, 3}
modified := original
modified[0] = 99
fmt.Println(original[0])  // 99 (changed!)`;

const codeMaps = `// Map declaration and initialization
var scores map[string]int  // nil map (cannot add)
scores = make(map[string]int)

// Map literal
ages := map[string]int{
    "Alice": 25,
    "Bob":   30,
    "Carol": 28,
}

// Add/update values
ages["David"] = 35
ages["Alice"] = 26  // update

// Get value with ok check (safe)
value, exists := ages["Alice"]
if exists {
    fmt.Println("Alice's age:", value)
} else {
    fmt.Println("Alice not found")
}

// Delete a key
delete(ages, "Bob")

// Map length
fmt.Println(len(ages))

// Iterate over map
for name, age := range ages {
    fmt.Printf("%s is %d years old\n", name, age)
}

// Map of slices
students := map[string][]string{
    "Math":    {"Alice", "Bob"},
    "Science": {"Carol", "David"},
}`;

const codeFunctions = `// Basic function
func greet(name string) string {
    return "Hello, " + name
}

// Multiple parameters
func add(a int, b int) int {
    return a + b
}

// Same type parameters shorthand
func multiply(a, b int) int {
    return a * b
}

// Multiple return values
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

// Named return values
func getCoordinates() (x, y int) {
    x = 10
    y = 20
    return  // naked return
}

// Variadic function (variable arguments)
func sum(numbers ...int) int {
    total := 0
    for _, n := range numbers {
        total += n
    }
    return total
}

// Function as value
func applyOperation(a, b int, op func(int, int) int) int {
    return op(a, b)
}

// Anonymous function
multiply := func(a, b int) int {
    return a * b
}`;

const codeStructs = `// Define a struct
type Person struct {
    Name    string
    Age     int
    Email   string
    Address string
}

// Create instances
person1 := Person{
    Name:  "Alice",
    Age:   25,
    Email: "alice@example.com",
}

person2 := Person{"Bob", 30, "bob@example.com", "123 Main St"}

// Access fields
fmt.Println(person1.Name)
person1.Age = 26

// Struct with methods
type Rectangle struct {
    Width  float64
    Height float64
}

// Method with value receiver
func (r Rectangle) Area() float64 {
    return r.Width * r.Height
}

// Method with pointer receiver (can modify)
func (r *Rectangle) Scale(factor float64) {
    r.Width *= factor
    r.Height *= factor
}

// Embedded structs (composition over inheritance)
type Employee struct {
    Person      // Embedded struct (fields promoted)
    EmployeeID string
    Salary     float64
}

emp := Employee{
    Person:     Person{Name: "Alice", Age: 25},
    EmployeeID: "EMP001",
    Salary:     75000,
}
fmt.Println(emp.Name)  // Promoted field!`;

const codeInterfaces = `// Define an interface
type Animal interface {
    Speak() string
    Move() string
}

// Dog implements Animal
type Dog struct {
    Name string
}

func (d Dog) Speak() string {
    return "Woof!"
}

func (d Dog) Move() string {
    return "Running on 4 legs"
}

// Cat implements Animal
type Cat struct {
    Name string
}

func (c Cat) Speak() string {
    return "Meow!"
}

func (c Cat) Move() string {
    return "Walking silently"
}

// Empty interface (can hold any type)
var anything interface{}
anything = 42
anything = "hello"
anything = Dog{Name: "Rex"}

// Type assertion
value, ok := anything.(Dog)
if ok {
    fmt.Println(value.Name)
}

// Type switch
func describe(i interface{}) {
    switch v := i.(type) {
    case int:
        fmt.Println("Integer:", v)
    case string:
        fmt.Println("String:", v)
    case Dog:
        fmt.Println("Dog:", v.Name)
    default:
        fmt.Println("Unknown type")
    }
}`;

const codeErrorHandling = `// Go has no exceptions - errors are values
import (
    "errors"
    "fmt"
)

// Function that returns error
func divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("cannot divide by zero")
    }
    return a / b, nil
}

// Using the function with error handling
result, err := divide(10, 0)
if err != nil {
    fmt.Println("Error:", err)
} else {
    fmt.Println("Result:", result)
}

// Custom error type
type ValidationError struct {
    Field string
    Value interface{}
}

func (e ValidationError) Error() string {
    return fmt.Sprintf("validation failed for %s: %v", e.Field, e.Value)
}

// Function using custom error
func validateAge(age int) error {
    if age < 0 {
        return ValidationError{Field: "age", Value: age}
    }
    if age > 150 {
        return ValidationError{Field: "age", Value: age}
    }
    return nil
}

// Panic and recover (rare, use for unrecoverable errors)
func safeDivide(a, b int) {
    defer func() {
        if r := recover(); r != nil {
            fmt.Println("Recovered from panic:", r)
        }
    }()
    
    if b == 0 {
        panic("division by zero")
    }
    fmt.Println(a / b)
}`;

const codeGoroutines = `// Goroutines - lightweight threads
import (
    "fmt"
    "time"
)

// Start a goroutine with 'go' keyword
func printNumbers() {
    for i := 1; i <= 5; i++ {
        fmt.Println(i)
        time.Sleep(100 * time.Millisecond)
    }
}

func main() {
    go printNumbers()  // Runs concurrently
    go printLetters()  // Another goroutine
    
    time.Sleep(1 * time.Second)  // Wait for goroutines
}

func printLetters() {
    for c := 'A'; c <= 'E'; c++ {
        fmt.Printf("%c\n", c)
        time.Sleep(150 * time.Millisecond)
    }
}

// WaitGroup for synchronization
import "sync"

func worker(id int, wg *sync.WaitGroup) {
    defer wg.Done()  // Signal completion
    
    fmt.Printf("Worker %d starting\n", id)
    time.Sleep(time.Second)
    fmt.Printf("Worker %d done\n", id)
}

var wg sync.WaitGroup
for i := 1; i <= 5; i++ {
    wg.Add(1)  // Increment counter
    go worker(i, &wg)
}
wg.Wait()  // Wait for all workers
fmt.Println("All workers complete")`;

const codeChannels = `// Channels - communication between goroutines
import "fmt"

// Basic channel
ch := make(chan int)

// Send and receive
go func() {
    ch <- 42  // Send value
}()
value := <-ch  // Receive value

// Buffered channel
ch := make(chan int, 2)  // Buffer size 2
ch <- 1
ch <- 2
// ch <- 3  // Would block (buffer full)

// Channel example: worker pool
func worker(id int, jobs <-chan int, results chan<- int) {
    for job := range jobs {
        results <- job * 2
    }
}

jobs := make(chan int, 10)
results := make(chan int, 10)

// Start workers
for w := 1; w <= 3; w++ {
    go worker(w, jobs, results)
}

// Send jobs
for j := 1; j <= 5; j++ {
    jobs <- j
}
close(jobs)  // No more jobs

// Collect results
for r := 1; r <= 5; r++ {
    <-results
}

// Select statement (wait on multiple channels)
select {
case msg1 := <-ch1:
    fmt.Println("Received from ch1:", msg1)
case msg2 := <-ch2:
    fmt.Println("Received from ch2:", msg2)
case <-time.After(1 * time.Second):
    fmt.Println("Timeout")
default:
    fmt.Println("No channels ready")
}`;

// ─── Reusable Sub-components ──────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-2xl font-bold mb-4 flex items-center text-gray-900">
      <span
        className="w-2 h-8 mr-3 rounded shrink-0"
        style={{ backgroundColor: ACCENT }}
      />
      {children}
    </h2>
  );
}

function CodeBlock({
  id,
  code,
  label = "Example",
  showTryIt = true,
  copiedId,
  onCopy,
}: {
  id: string;
  code: string;
  label?: string;
  showTryIt?: boolean;
  copiedId: string | null;
  onCopy: (code: string, id: string) => void;
}) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-gray-300">
      <div className="bg-[#E7E9EB] px-4 py-3 flex items-center justify-between border-b border-gray-300">
        <span className="text-sm font-bold text-gray-900">{label}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => onCopy(code, id)}
          className="h-8 text-gray-700 hover:text-gray-900"
        >
          {copiedId === id ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </Button>
      </div>
      <div
        className="bg-white p-4 sm:p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-xs sm:text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80"
            style={{ backgroundColor: ACCENT }}
          >
            <Play className="w-4 h-4 mr-2" />
            Try it Yourself »
          </Button>
        </div>
      )}
    </div>
  );
}

function TipBox({
  emoji = "💡",
  title = "Tip",
  color = "yellow",
  children,
}: {
  emoji?: string;
  title?: string;
  color?: "yellow" | "blue" | "green" | "red";
  children: React.ReactNode;
}) {
  const map = {
    yellow: { bg: "bg-[#ffffcc]", border: "border-[#ffeb3b]" },
    blue:   { bg: "bg-[#eef4fb]", border: "border-[#3776ab]" },
    green:  { bg: "bg-[#f0f9eb]", border: "border-[#6db33f]" },
    red:    { bg: "bg-[#fff0f0]", border: "border-[#e53e3e]" },
  };
  const s = map[color];
  return (
    <div className={`${s.bg} border-l-4 ${s.border} p-4 rounded my-6`}>
      <p className="text-sm m-0 text-gray-800">
        <strong>
          {emoji} {title}:
        </strong>{" "}
        {children}
      </p>
    </div>
  );
}

function ExplainTable({
  rows,
}: {
  rows: { keyword: string; meaning: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        🔍 What each keyword means
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ keyword, meaning }) => (
          <div
            key={keyword}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {keyword}
            </code>
            <span className="text-sm text-gray-600">→ {meaning}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const GoLangIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Go Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cbp = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">

        {/* Mobile backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ───────────────────────────────────────────────────────── */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="Go Tutorial"
          icon={<Code2 className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#00ADD8]"
        />

        {/* Mobile FAB */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="fixed bottom-6 right-6 lg:hidden z-50 p-3 text-white rounded-full shadow-lg hover:scale-110 transition-transform active:scale-95"
          style={{ backgroundColor: ACCENT }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>

        {/* ── Main Content ──────────────────────────────────────────────────── */}
        <main className="flex-1 w-full lg:w-auto lg:ml-0 bg-white min-h-[calc(100vh-4rem)]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">

            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span>Go</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Go HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                Go Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Learn Go — the modern, fast, and simple language from Google
                built for the cloud era! 🚀
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Every Go concept is explained in simple words with easy
                    examples. No prior programming experience is required. Go
                    was designed to be simple, readable, and easy to learn!
                  </p>
                </div>
              </div>

              {/* ── What is Go ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Go? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Go</strong> (also called{" "}
                    <strong className="text-gray-900">Golang</strong>) is a{" "}
                    <strong className="text-gray-900">
                      statically typed, compiled programming language
                    </strong>{" "}
                    designed at Google by Robert Griesemer, Rob Pike, and Ken
                    Thompson (the creator of Unix!).
                  </p>
                  <p>
                    Go was created to solve the problems of modern software
                    development: slow compilation, complex concurrency, and
                    difficult-to-read code. It combines the performance of C++
                    with the readability of Python.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏗️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Imagine building with LEGO bricks. Go is like having
                    perfectly designed, simple bricks that snap together easily.
                    Other languages might give you 1000 different special pieces,
                    but Go gives you 50 simple ones that can build anything —
                    with less confusion and fewer mistakes!
                  </p>
                </div>
              </section>

              {/* ── Why Go ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Choose Go? ⭐</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  {[
                    { 
                      title: "Blazing Fast", 
                      desc: "Compiles to machine code — runs as fast as C/C++. Perfect for high-performance applications.", 
                      icon: "⚡" 
                    },
                    { 
                      title: "Simple Syntax", 
                      desc: "Only 25 keywords! You can learn the entire language in a weekend. No complex features.", 
                      icon: "📖" 
                    },
                    { 
                      title: "Built-in Concurrency", 
                      desc: "Goroutines and channels make concurrent programming safe and easy.", 
                      icon: "🔄" 
                    },
                    { 
                      title: "Great Tooling", 
                      desc: "Comes with fmt, test, vet, and a built-in formatter. No fighting over style!", 
                      icon: "🛠️" 
                    },
                    { 
                      title: "Fast Compilation", 
                      desc: "Compiles large codebases in seconds. No waiting for builds.", 
                      icon: "🏃" 
                    },
                    { 
                      title: "Cross-Platform", 
                      desc: "Build for Windows, Mac, Linux, and even WebAssembly from the same code.", 
                      icon: "🌍" 
                    },
                  ].map(({ title, desc, icon }) => (
                    <div
                      key={title}
                      className="bg-[#E7E9EB] p-4 sm:p-5 rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="text-2xl mb-2">{icon}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── What is Go used for ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Go Used For? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "☁️", title: "Cloud Services", desc: "Docker, Kubernetes, and many cloud tools are written in Go.", border: "border-blue-400" },
                    { emoji: "🌐", title: "Web Servers", desc: "Build fast, scalable web APIs and microservices.", border: "border-green-500" },
                    { emoji: "🔧", title: "DevOps Tools", desc: "Terraform, Prometheus, and other infrastructure tools.", border: "border-yellow-400" },
                    { emoji: "🗄️", title: "Databases", desc: "CockroachDB, InfluxDB, and other databases use Go.", border: "border-red-400" },
                    { emoji: "📦", title: "CLI Tools", desc: "Build fast command-line applications.", border: "border-purple-400" },
                    { emoji: "🎮", title: "Game Servers", desc: "Real-time multiplayer game backends.", border: "border-orange-400" },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-4 sm:p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-2xl sm:text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-sm sm:text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Variables ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables — Storing Data 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Go is a <strong className="text-gray-900">statically typed</strong>{" "}
                  language, meaning variables have a fixed type. But Go also has{" "}
                  <strong className="text-gray-900">type inference</strong> to
                  reduce typing!
                </p>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "var", meaning: "Declares a variable (can be used anywhere)." },
                    { keyword: ":=", meaning: "Short declaration — only inside functions. Type is inferred." },
                    { keyword: "string", meaning: "Type annotation — tells Go what kind of data." },
                  ]}
                />

                <TipBox emoji="💡" title="Go's Zero Values" color="blue">
                  Every variable in Go has a default "zero value" — even if you don't set one!
                  Numbers default to <code className="bg-gray-200 px-1 rounded">0</code>, strings to{" "}
                  <code className="bg-gray-200 px-1 rounded">""</code> (empty), and booleans to{" "}
                  <code className="bg-gray-200 px-1 rounded">false</code>. No uninitialized variables!
                </TipBox>
              </section>

              {/* ── Constants ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Constants — Unchangeable Values 🔒</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Use <code className="bg-gray-200 px-2 py-1 rounded text-sm">const</code> for values
                  that never change. Constants can be calculated at compile time.
                </p>

                <CodeBlock id="constants" code={codeConstants} label="Constants Example" {...cbp} />
              </section>

              {/* ── Data Types ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Data Types — Different Kinds of Data 🔢</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Go has strong types — you can't mix them accidentally. Each
                  type has a specific purpose and memory size.
                </p>

                <CodeBlock id="datatypes" code={codeDataTypes} label="Data Types Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Type", "Size", "Range", "Use case"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["bool", "1 byte", "true/false", "Conditional logic"],
                        ["int", "32/64 bit", "Platform dependent", "General counting"],
                        ["int8", "1 byte", "-128 to 127", "Small numbers"],
                        ["int64", "8 bytes", "-9 quintillion to 9 quintillion", "Large numbers"],
                        ["float32", "4 bytes", "~6 decimal digits", "Precision is OK"],
                        ["float64", "8 bytes", "~15 decimal digits", "Default for decimals"],
                        ["string", "16 bytes + data", "Any text", "Text values"],
                        ["byte", "1 byte", "0-255", "ASCII characters"],
                        ["rune", "4 bytes", "Unicode code point", "International text"],
                      ].map(([type, size, range_, use]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold" style={{ color: ACCENT }}>{type}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{size}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{range_}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Control Flow ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Control Flow — Making Decisions 🚦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Go has simple control flow. No ternary operator, no while loop
                  (just <code className="bg-gray-200 px-2 py-1 rounded text-sm">for</code>), and
                  no unnecessary complexity.
                </p>

                <CodeBlock id="controlflow" code={codeControlFlow} label="Control Flow Example" {...cbp} />
              </section>

              {/* ── Loops ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Loops — Repeating Tasks 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Go has only <code className="bg-gray-200 px-2 py-1 rounded text-sm">for</code> loops.
                  No <code className="bg-gray-200 px-1 rounded">while</code> or{" "}
                  <code className="bg-gray-200 px-1 rounded">do-while</code> — you just use{" "}
                  <code className="bg-gray-200 px-1 rounded">for</code> in different ways.
                </p>

                <CodeBlock id="loops" code={codeLoops} label="Loops Example" {...cbp} />
              </section>

              {/* ── Arrays ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Arrays — Fixed-Size Lists 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Arrays in Go have a <strong className="text-gray-900">fixed size</strong> that
                  cannot change. They are <strong className="text-gray-900">values</strong> (copied
                  when assigned), not references.
                </p>

                <CodeBlock id="arrays" code={codeArrays} label="Arrays Example" {...cbp} />

                <TipBox emoji="💡" title="Important" color="yellow">
                  In practice, you'll use <strong className="text-gray-900">slices</strong> more often
                  than arrays. Slices are dynamic and more flexible!
                </TipBox>
              </section>

              {/* ── Slices ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Slices — Dynamic Arrays 🧩</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Slices are the <strong className="text-gray-900">go-to data structure</strong> for
                  working with sequences in Go. They're like arrays but can grow
                  and shrink.
                </p>

                <CodeBlock id="slices" code={codeSlices} label="Slices Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "append()", meaning: "Adds elements to a slice (returns new slice)." },
                    { keyword: "make()", meaning: "Creates a slice with specific length and capacity." },
                    { keyword: "copy()", meaning: "Copies elements from one slice to another." },
                    { keyword: "len()", meaning: "Returns the current length of a slice." },
                    { keyword: "cap()", meaning: "Returns the capacity (maximum length before reallocation)." },
                  ]}
                />
              </section>

              {/* ── Maps ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Maps — Key-Value Pairs 🗺️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Maps store key-value pairs, like dictionaries in Python or
                  objects in JavaScript. Keys and values must have consistent types.
                </p>

                <CodeBlock id="maps" code={codeMaps} label="Maps Example" {...cbp} />

                <TipBox emoji="⚠️" title="Important" color="red">
                  Always check if a key exists using the <code className="bg-gray-200 px-1 rounded">, ok</code> idiom!
                  Accessing a non-existent key returns the zero value, which might be valid data.
                </TipBox>
              </section>

              {/* ── Functions ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Functions — Reusable Code 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Functions are the building blocks of Go programs. Go functions
                  can return <strong className="text-gray-900">multiple values</strong> —
                  perfect for returning results with errors!
                </p>

                <CodeBlock id="functions" code={codeFunctions} label="Functions Example" {...cbp} />
              </section>

              {/* ── Structs ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Structs — Custom Types 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Structs are collections of fields. They're like classes but
                  without inheritance. Go uses <strong className="text-gray-900">composition</strong>{" "}
                  instead of inheritance.
                </p>

                <CodeBlock id="structs" code={codeStructs} label="Structs Example" {...cbp} />
              </section>

              {/* ── Interfaces ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Interfaces — Behavior Contracts 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Interfaces define behavior. In Go, interfaces are{" "}
                  <strong className="text-gray-900">satisfied implicitly</strong> —
                  you don't need to declare that a type implements an interface!
                </p>

                <CodeBlock id="interfaces" code={codeInterfaces} label="Interfaces Example" {...cbp} />

                <TipBox emoji="🎯" title="Interface Philosophy" color="green">
                  "Accept interfaces, return structs." — A common Go proverb.
                  Define small, focused interfaces (like <code className="bg-gray-200 px-1 rounded">io.Reader</code> and{" "}
                  <code className="bg-gray-200 px-1 rounded">io.Writer</code>).
                </TipBox>
              </section>

              {/* ── Error Handling ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Error Handling — No Exceptions! ⚠️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Go doesn't have exceptions. Instead, errors are{" "}
                  <strong className="text-gray-900">just values</strong> returned
                  from functions. This makes error handling explicit and clear.
                </p>

                <CodeBlock id="errors" code={codeErrorHandling} label="Error Handling Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "error", meaning: "Built-in interface for error values." },
                    { keyword: "errors.New()", meaning: "Creates a simple error string." },
                    { keyword: "panic()", meaning: "For unrecoverable errors (like bugs)." },
                    { keyword: "recover()", meaning: "Catches a panic (rarely used)." },
                    { keyword: "defer", meaning: "Schedules a function to run after surrounding function completes." },
                  ]}
                />
              </section>

              {/* ── Goroutines ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Goroutines — Lightweight Threads 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Goroutines are Go's secret weapon! They're{" "}
                  <strong className="text-gray-900">super lightweight threads</strong> —
                  you can run thousands of them simultaneously. Just add the{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">go</code> keyword!
                </p>

                <CodeBlock id="goroutines" code={codeGoroutines} label="Goroutines Example" {...cbp} />

                <TipBox emoji="⚡" title="Goroutine Fact" color="blue">
                  Goroutines start with only <strong className="text-gray-900">2KB of stack space</strong>
                  (compared to 1MB+ for OS threads). You can run millions of goroutines
                  in a single program!
                </TipBox>
              </section>

              {/* ── Channels ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Channels — Communicate Between Goroutines 📡</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Channels are Go's way of safely sharing data between goroutines.
                  The slogan is:{" "}
                  <strong className="text-gray-900">
                    "Don't communicate by sharing memory; share memory by communicating."
                  </strong>
                </p>

                <CodeBlock id="channels" code={codeChannels} label="Channels Example" {...cbp} />
              </section>

              {/* ── Companies Using Go ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Who Uses Go? 🏢</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6">
                  {[
                    { name: "Google", logo: "🔵", desc: "Kubernetes, Docker, and many internal tools" },
                    { name: "Uber", logo: "🖤", desc: "Geofencing and real-time dispatch" },
                    { name: "Netflix", logo: "🔴", desc: "Content delivery and streaming" },
                    { name: "Dropbox", logo: "💙", desc: "Migrated from Python to Go for performance" },
                    { name: "Twitch", logo: "🟣", desc: "Real-time chat and alerts" },
                    { name: "Cloudflare", logo: "🟠", desc: "DNS and edge services" },
                  ].map(({ name, logo, desc }) => (
                    <div
                      key={name}
                      className="bg-gray-50 p-3 rounded-lg text-center hover:shadow-md transition-shadow"
                    >
                      <div className="text-2xl mb-1">{logo}</div>
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                      <p className="text-xs text-gray-500 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Go vs Other Languages ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Go vs Other Languages ⚖️</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[500px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Feature</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Go</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Python</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Java</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Rust</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Performance", "⚡ Very Fast", "🐢 Slower", "⚡ Fast (JIT)", "⚡ Very Fast"],
                        ["Learning Curve", "🟢 Easy", "🟢 Easy", "🟡 Moderate", "🔴 Steep"],
                        ["Concurrency", "✅ Goroutines", "⚠️ GIL limited", "✅ Threads", "✅ Async/await"],
                        ["Compilation", "✅ Fast", "❌ Interpreted", "⚠️ Moderate", "⚠️ Slow"],
                        ["Memory Safety", "✅ GC", "✅ GC", "✅ GC", "✅ Ownership"],
                        ["Binary Size", "✅ Small", "❌ N/A", "⚠️ Large", "✅ Tiny"],
                        ["Error Handling", "✅ Explicit", "⚠️ Exceptions", "⚠️ Exceptions", "✅ Result type"],
                      ].map((row) => (
                        <tr key={row[0]} className="bg-white hover:bg-gray-50">
                          {row.map((cell, i) => (
                            <td key={i} className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Go Tools ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Essential Go Tools 🛠️</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "go fmt", tag: "Built-in", desc: "Automatically formats your code. No more style arguments!", border: "border-blue-400" },
                    { name: "go vet", tag: "Built-in", desc: "Reports suspicious constructs and potential bugs.", border: "border-green-400" },
                    { name: "go test", tag: "Built-in", desc: "Built-in testing with benchmarking and coverage.", border: "border-yellow-400" },
                    { name: "go mod", tag: "Built-in", desc: "Module system for dependency management.", border: "border-purple-400" },
                    { name: "go run", tag: "Built-in", desc: "Compiles and runs code in one step.", border: "border-red-400" },
                    { name: "go build", tag: "Built-in", desc: "Compiles code into a static binary.", border: "border-indigo-400" },
                  ].map(({ name, tag, desc, border }) => (
                    <div
                      key={name}
                      className={`flex items-start gap-3 p-3 sm:p-4 rounded-lg border-l-4 ${border} bg-gray-50 hover:bg-white hover:shadow-sm transition-all`}
                    >
                      <div className="shrink-0 mt-0.5">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-bold text-white whitespace-nowrap"
                          style={{ backgroundColor: ACCENT }}
                        >
                          {tag}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <TipBox emoji="💻" title="Getting Started" color="green">
                  Install Go from <strong className="text-gray-900">go.dev/dl</strong>. Then open your terminal
                  and type <code className="bg-gray-200 px-1 rounded">go version</code>. That's it — you're ready to Go!
                </TipBox>
              </section>

              {/* ── Go Cheatsheet ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[420px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Concept", "Syntax", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Variable", "var name type", "var age int"],
                        ["Short var", "name := value", "age := 25"],
                        ["Constant", "const name = value", "const pi = 3.14"],
                        ["Function", "func name() Type", "func add(a,b int) int"],
                        ["Multiple returns", "func() (Type, Type)", "func div(a,b int) (int, error)"],
                        ["If statement", "if condition { }", "if x > 0 { }"],
                        ["For loop", "for i := 0; i < n; i++ { }", "for i := 0; i < 5; i++ { }"],
                        ["For range", "for i, v := range slice { }", "for i, v := range nums { }"],
                        ["Switch", "switch value { case: }", "switch day { case \"Mon\": }"],
                        ["Slice", "make([]Type, len, cap)", "make([]int, 5, 10)"],
                        ["Map", "make(map[Key]Value)", "make(map[string]int)"],
                        ["Goroutine", "go function()", "go process()"],
                        ["Channel", "make(chan Type)", "make(chan int)"],
                        ["Defer", "defer function()", "defer file.Close()"],
                      ].map(([concept, syntax, ex]) => (
                        <tr key={concept} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{concept}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600">{syntax}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500 whitespace-nowrap">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-4 sm:p-6"
                  style={{ backgroundColor: "#fff8ee", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Go was created by Ken Thompson, who also invented Unix and the B programming language (precursor to C)!",
                      "The Go gopher mascot was created by Renée French, who also drew the Plan 9 bunny.",
                      "Go's compilation speed is so fast that it feels like an interpreted language.",
                      "Docker, Kubernetes, Terraform, Prometheus, and many other cloud-native tools are written in Go.",
                      "Go has built-in race detection — just add the '-race' flag to 'go test'!",
                      "The Go playground lets you run Go code in your browser at play.golang.org.",
                      "Go's garbage collector pauses for less than 1 millisecond in most applications.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span className="mr-2 font-bold shrink-0" style={{ color: ACCENT }}>✓</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Go HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Play className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Practice in Go Playground
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run Go code in your browser — no installation
                    needed. Perfect for beginners learning the basics!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Go Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Go Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next backend developer interview with
                    common Go questions and clear, beginner-friendly answers.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Interview Preparation
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>

            </article>
          </div>
        </main>
      </div>
    </div>
  );
};

export default GoLangIntroPage;