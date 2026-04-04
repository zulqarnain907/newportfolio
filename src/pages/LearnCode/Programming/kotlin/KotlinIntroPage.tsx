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
  Zap,
  Code,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#7F52FF"; // Kotlin purple
// const ACCENT_LIGHT = "#A970FF"; // Lighter Kotlin purple

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Kotlin Tutorial",
    items: [
      "Kotlin HOME",
      "Kotlin Introduction",
      "Kotlin Getting Started",
      "Kotlin Syntax",
      "Kotlin Variables",
      "Kotlin Data Types",
      "Kotlin Operators",
      "Kotlin Strings",
      "Kotlin Arrays",
      "Kotlin Conditions",
      "Kotlin When",
      "Kotlin Loops",
      "Kotlin Functions",
      "Kotlin Function Parameters",
      "Kotlin Lambda Functions",
      "Kotlin Scope Functions",
    ],
  },
  {
    title: "Object-Oriented",
    items: [
      "Kotlin OOP",
      "Kotlin Classes",
      "Kotlin Constructors",
      "Kotlin Inheritance",
      "Kotlin Polymorphism",
      "Kotlin Abstract Classes",
      "Kotlin Interfaces",
      "Kotlin Data Classes",
      "Kotlin Sealed Classes",
      "Kotlin Enum Classes",
    ],
  },
  {
    title: "Advanced Topics",
    items: [
      "Kotlin Null Safety",
      "Kotlin Collections",
      "Kotlin Sequences",
      "Kotlin Coroutines",
      "Kotlin Generics",
      "Kotlin Extensions",
      "Kotlin Delegation",
      "Kotlin Reflection",
      "Kotlin Annotations",
    ],
  },
  {
    title: "Android Development",
    items: [
      "Android Basics",
      "Kotlin for Android",
      "Jetpack Compose",
      "ViewModel",
      "LiveData",
      "Room Database",
      "Retrofit",
      "Dagger Hilt",
    ],
  },
  {
    title: "Resources",
    items: [
      "Kotlin Playground",
      "Kotlin Examples",
      "Kotlin Koans",
      "Kotlin Documentation",
      "Kotlin Community",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHelloWorld = `// Hello World in Kotlin
fun main() {
    println("Hello, World! 👋")
}

// With parameters
fun main(args: Array<String>) {
    println("Hello, \${args[0]}!")
}`;

const codeVariables = `// Variable declaration in Kotlin
fun main() {
    // val = immutable (read-only) - like final in Java
    val name: String = "Alice"
    val age = 25  // Type inference - Kotlin knows it's Int
    
    // var = mutable (can be changed)
    var score = 100
    score = 95  // This is allowed
    
    // Different data types
    val pi: Double = 3.14159
    val isStudent: Boolean = true
    val grade: Char = 'A'
    val numbers: IntArray = intArrayOf(1, 2, 3)
    
    // String templates
    println("Name: $name, Age: $age")
    println("Score: \${score + 5}")  // Expressions in templates
    
    // Nullable types (more on this later)
    var middleName: String? = null
    println("Middle name length: \${middleName?.length ?: 0}")
}`;

const codeConditions = `fun main() {
    val score = 85
    
    // Traditional if-else
    if (score >= 90) {
        println("Grade: A")
    } else if (score >= 80) {
        println("Grade: B")
    } else if (score >= 70) {
        println("Grade: C")
    } else {
        println("Grade: F")
    }
    
    // If as expression (returns value)
    val grade = if (score >= 90) "A" 
                else if (score >= 80) "B"
                else if (score >= 70) "C"
                else "F"
    println("Grade: $grade")
    
    // When expression (replaces switch)
    val day = 3
    val dayName = when (day) {
        1 -> "Monday"
        2 -> "Tuesday"
        3 -> "Wednesday"
        4 -> "Thursday"
        5 -> "Friday"
        6, 7 -> "Weekend"
        else -> "Invalid day"
    }
    println("Day: $dayName")
    
    // When with ranges
    val temperature = 25
    val weather = when (temperature) {
        in -30..0 -> "Freezing ❄️"
        in 1..15 -> "Cold 🧥"
        in 16..25 -> "Mild ☀️"
        in 26..40 -> "Hot 🔥"
        else -> "Extreme 🌪️"
    }
    println("Weather: $weather")
}`;

const codeLoops = `fun main() {
    // For loop with range
    println("Numbers 1 to 5:")
    for (i in 1..5) {
        print("$i ")
    }
    println()
    
    // For loop with until (excludes upper bound)
    println("Numbers 0 to 4:")
    for (i in 0 until 5) {
        print("$i ")
    }
    println()
    
    // For loop with step
    println("Even numbers:")
    for (i in 0..10 step 2) {
        print("$i ")
    }
    println()
    
    // For loop with downTo
    println("Countdown:")
    for (i in 5 downTo 1) {
        print("$i ")
    }
    println()
    
    // While loop
    var count = 0
    while (count < 5) {
        print("\${count++} ")
    }
    println()
    
    // Do-while loop
    var x = 0
    do {
        print("\${x++} ")
    } while (x < 5)
    println()
    
    // Iterating over collections
    val names = listOf("Alice", "Bob", "Charlie")
    for (name in names) {
        println("Hello, $name!")
    }
    
    // With index
    for ((index, name) in names.withIndex()) {
        println("$index: $name")
    }
}`;

const codeFunctions = `// Basic function
fun greet(name: String) {
    println("Hello, $name!")
}

// Function with return type
fun add(a: Int, b: Int): Int {
    return a + b
}

// Single-expression function (no braces, no return keyword)
fun multiply(a: Int, b: Int) = a * b

// Function with default parameters
fun introduce(name: String, age: Int = 18, city: String = "Unknown") {
    println("$name is $age years old from $city")
}

// Named arguments
fun displayInfo(name: String, email: String, phone: String) {
    println("Name: $name, Email: $email, Phone: $phone")
}

// Varargs (variable number of arguments)
fun sum(vararg numbers: Int): Int {
    return numbers.sum()
}

// Higher-order function (function that takes a function)
fun operate(a: Int, b: Int, operation: (Int, Int) -> Int): Int {
    return operation(a, b)
}

// Lambda functions
val square = { x: Int -> x * x }
val addLambda = { a: Int, b: Int -> a + b }

fun main() {
    greet("Alice")
    println("Sum: \${add(5, 3)}")
    println("Product: \${multiply(4, 5)}")
    
    introduce("Bob", 25, "New York")
    introduce("Charlie") // Uses default values
    
    displayInfo(
        name = "Diana",
        email = "diana@example.com",
        phone = "123-456-7890"
    )
    
    println("Sum of 1,2,3: \${sum(1, 2, 3)}")
    
    // Using higher-order function
    val result = operate(10, 5) { a, b -> a - b }
    println("10 - 5 = $result")
    
    // Using lambda
    println("Square of 7: \${square(7)}")
    println("Lambda sum: \${addLambda(8, 3)}")
    
    // Function references
    val numbers = listOf(1, 2, 3, 4, 5)
    println("Filtered evens: \${numbers.filter { it % 2 == 0 }}")
}`;

const codeNullSafety = `// Null safety - one of Kotlin's best features!
fun main() {
    // Nullable type (can be null)
    var name: String? = "Alice"
    name = null  // This is allowed for nullable types
    
    // Non-nullable type (cannot be null)
    var city: String = "New York"
    // city = null  // Compilation error!
    
    // Safe call operator (?.) - returns null if object is null
    val length = name?.length
    println("Length: $length")  // Prints "Length: null"
    
    // Elvis operator (?:) - provides default value
    val nameLength = name?.length ?: 0
    println("Name length: $nameLength")
    
    // Not-null assertion (!!) - use carefully!
    // val definitelyNotNull = name!!.length  // Throws NullPointerException if null
    
    // Safe casts (as?)
    val obj: Any = "Hello"
    val str: String? = obj as? String  // Safe cast
    
    // let function for safe execution
    name?.let {
        println("Name is not null: $it")
        println("Length: \${it.length}")
    }
    
    // Collection with nullable types
    val nullableList: List<String?> = listOf("A", null, "B", null, "C")
    val nonNullList = nullableList.filterNotNull()
    println("Filtered: $nonNullList")  // [A, B, C]
    
    // Late initialization (for non-null types initialized later)
    lateinit var lateVar: String
    lateVar = "Now initialized"
    // Check if initialized
    if (::lateVar.isInitialized) {
        println(lateVar)
    }
}`;

const codeClasses = `// Primary constructor
class Person(val name: String, var age: Int) {
    // Initializer block
    init {
        println("Person created: $name, age $age")
    }
    
    // Secondary constructor
    constructor(name: String) : this(name, 0) {
        println("Secondary constructor called")
    }
    
    // Methods
    fun greet() {
        println("Hello, my name is $name")
    }
    
    fun haveBirthday() {
        age++
        println("Happy birthday! Now $age years old")
    }
}

// Data classes - automatically generate equals(), hashCode(), toString(), copy()
data class User(val id: Int, val username: String, val email: String)

// Sealed class - restricted class hierarchy
sealed class Result {
    data class Success(val data: String) : Result()
    data class Error(val message: String) : Result()
    object Loading : Result()
}

// Enum class
enum class Priority {
    LOW, MEDIUM, HIGH
}

// Abstract class
abstract class Animal {
    abstract fun makeSound()
    
    fun sleep() {
        println("Sleeping...")
    }
}

class Dog : Animal() {
    override fun makeSound() {
        println("Woof! Woof!")
    }
}

// Interface
interface Flyable {
    fun fly()
}

class Bird : Flyable {
    override fun fly() {
        println("Flying high!")
    }
}

fun main() {
    val person = Person("Alice", 25)
    person.greet()
    person.haveBirthday()
    
    // Data class usage
    val user1 = User(1, "alice123", "alice@example.com")
    val user2 = user1.copy(id = 2, username = "bob456")
    println(user1)
    println(user2)
    
    // Sealed class usage
    val result: Result = Result.Success("Data loaded")
    when (result) {
        is Result.Success -> println("Success: \${result.data}")
        is Result.Error -> println("Error: \${result.message}")
        Result.Loading -> println("Loading...")
    }
    
    // Enum usage
    val priority = Priority.HIGH
    println("Priority: $priority")
    
    val dog = Dog()
    dog.makeSound()
    dog.sleep()
    
    val bird = Bird()
    bird.fly()
}`;

const codeCollections = `fun main() {
    // Immutable collections (List, Set, Map)
    val numbers = listOf(1, 2, 3, 4, 5)
    val uniqueNumbers = setOf(1, 2, 3, 2, 1)  // [1, 2, 3]
    val scores = mapOf("Alice" to 95, "Bob" to 87, "Charlie" to 92)
    
    // Mutable collections
    val mutableNumbers = mutableListOf(1, 2, 3)
    mutableNumbers.add(4)
    mutableNumbers.addAll(listOf(5, 6))
    
    val mutableScores = mutableMapOf("Alice" to 95)
    mutableScores["Bob"] = 87
    
    // Collection operations
    val doubled = numbers.map { it * 2 }  // [2, 4, 6, 8, 10]
    val evens = numbers.filter { it % 2 == 0 }  // [2, 4]
    val sum = numbers.reduce { acc, i -> acc + i }  // 15
    val anyEven = numbers.any { it % 2 == 0 }  // true
    val allPositive = numbers.all { it > 0 }  // true
    
    println("Numbers: $numbers")
    println("Doubled: $doubled")
    println("Evens: $evens")
    println("Sum: $sum")
    
    // Group by
    val words = listOf("apple", "banana", "apricot", "blueberry")
    val groupedByFirst = words.groupBy { it.first() }
    println("Grouped by first letter: $groupedByFirst")
    
    // Flat map
    val nested = listOf(listOf(1, 2), listOf(3, 4), listOf(5, 6))
    val flattened = nested.flatten()
    println("Flattened: $flattened")
    
    // Sequence (lazy evaluation for performance)
    val largeList = (1..1000000).toList()
    val result = largeList.asSequence()
        .filter { it % 2 == 0 }
        .map { it * 2 }
        .take(10)
        .toList()
    println("First 10 even numbers doubled: $result")
    
    // Destructuring declarations
    val (name, score) = Pair("Alice", 95)
    println("$name scored $score")
    
    val (first, second, third) = Triple(1, 2, 3)
}`;

const codeCoroutines = `import kotlinx.coroutines.*

// Basic coroutine example
suspend fun fetchData(): String {
    delay(1000)  // Simulate network call (non-blocking)
    return "Data loaded"
}

suspend fun processData(data: String): String {
    delay(500)  // Simulate processing
    return "Processed: $data"
}

fun main() = runBlocking {
    println("Start: \${Thread.currentThread().name}")
    
    // Launch coroutine (fire and forget)
    val job = launch {
        println("Coroutine started: \${Thread.currentThread().name}")
        delay(1000)
        println("Coroutine finished")
    }
    
    // Async coroutine (returns a result)
    val deferred = async {
        println("Async started")
        fetchData()
    }
    
    val result = deferred.await()
    println("Async result: $result")
    
    // Sequential execution
    val data = fetchData()
    val processed = processData(data)
    println("Processed: $processed")
    
    // Parallel execution
    val data1 = async { fetchData() }
    val data2 = async { fetchData() }
    val combined = "\${data1.await()} + \${data2.await()}"
    println("Combined: $combined")
    
    job.join()  // Wait for job to complete
    
    // Coroutine scope
    CoroutineScope(Dispatchers.IO).launch {
        println("Running on IO thread: \${Thread.currentThread().name}")
    }
    
    // With timeout
    withTimeoutOrNull(2000) {
        delay(3000)
        println("This won't print")
    }
    println("Timeout completed")
    
    println("End: \${Thread.currentThread().name}")
}

// Suspend function example
suspend fun performTask() {
    println("Task started")
    delay(1000)
    println("Task completed")
}`;

const codeExtensions = `// Extension functions - add functionality to existing classes
fun String.reverse(): String {
    return this.reversed()
}

fun String.isEmail(): Boolean {
    return this.contains("@") && this.contains(".")
}

fun Int.times(message: String): String {
    return message.repeat(this)
}

// Extension property
val String.wordCount: Int
    get() = this.split(" ").size

// Generic extension
fun <T> List<T>.secondOrNull(): T? {
    return if (this.size >= 2) this[1] else null
}

// Infix functions (allows natural syntax)
infix fun Int.times(str: String): String {
    return str.repeat(this)
}

infix fun String.containsWord(word: String): Boolean {
    return this.contains(word, ignoreCase = true)
}

fun main() {
    // Using extension functions
    val text = "Kotlin"
    println("Reversed: \${text.reverse()}")
    
    val email = "user@example.com"
    println("Is email: \${email.isEmail()}")
    
    val message = 3.times("Hello ")
    println(message)
    
    val sentence = "Kotlin is amazing"
    println("Word count: \${sentence.wordCount}")
    
    val numbers = listOf(1, 2, 3, 4, 5)
    println("Second element: \${numbers.secondOrNull()}")
    
    // Using infix functions
    println(5 times "Hi ")  // Infix call
    println("Kotlin is fun" containsWord "Fun")  // true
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
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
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
  rows: { concept: string; explanation: string }[];
}) {
  return (
    <div className="my-6 rounded-lg border border-gray-200 overflow-hidden">
      <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
        📚 Key Concepts Explained
      </div>
      <div className="divide-y divide-gray-100">
        {rows.map(({ concept, explanation }) => (
          <div
            key={concept}
            className="flex flex-col sm:flex-row gap-2 px-4 py-3 bg-white hover:bg-gray-50"
          >
            <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono text-gray-900 shrink-0 self-start">
              {concept}
            </code>
            <span className="text-sm text-gray-600">→ {explanation}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
const KotlinIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Kotlin Introduction");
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
          title="Kotlin Tutorial"
          icon={<Code className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#7F52FF]"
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
              <span>Kotlin</span>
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
                Kotlin HOME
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
                Kotlin Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Modern, concise, and safe — the language that took Android development by storm
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    The Modern Language That's Taking Over Android!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Kotlin is a modern, statically-typed programming language that runs on the JVM (Java Virtual Machine).
                    It's concise, safe, interoperable with Java, and has become Google's preferred language for Android
                    development. If you know Java, you'll pick up Kotlin in no time — but you'll love how much cleaner it is!
                  </p>
                </div>
              </div>

              {/* ── What is Kotlin ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Kotlin? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Kotlin</strong> is a modern, open-source programming language
                    developed by JetBrains (the company behind IntelliJ IDEA). It was designed to be
                    <strong className="text-gray-900"> pragmatic, concise, and safe</strong>, while being fully
                    interoperable with Java.
                  </p>
                  <p>
                    Kotlin runs on the <strong className="text-gray-900">JVM</strong>, can compile to
                    <strong className="text-gray-900"> JavaScript</strong>, and even to{" "}
                    <strong className="text-gray-900">native binaries</strong> via Kotlin/Native. This makes it
                    versatile for backend, frontend, Android, iOS, and even embedded development.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🚗</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    If Java is like a reliable but verbose sedan with manual transmission, Kotlin is like a modern
                    electric car — it's more efficient, has fewer moving parts, comes with safety features built-in,
                    and is just more enjoyable to drive. Both will get you where you need to go, but one makes the
                    journey much more pleasant!
                  </p>
                </div>
              </section>

              {/* ── Why Kotlin ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn Kotlin? 🚀</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "📱", title: "Android Official", desc: "Google officially supports Kotlin for Android development. It's the future of Android!", border: "border-blue-400" },
                    { emoji: "✂️", title: "Concise", desc: "Reduce boilerplate code by ~40% compared to Java. Less code = fewer bugs.", border: "border-green-500" },
                    { emoji: "🛡️", title: "Null Safety", desc: "NullPointerException is nearly eliminated. The type system distinguishes nullable from non-nullable.", border: "border-yellow-400" },
                    { emoji: "🔄", title: "Java Interop", desc: "100% interoperable with Java. Use Java libraries seamlessly in Kotlin and vice versa.", border: "border-red-400" },
                    { emoji: "⚡", title: "Coroutines", desc: "Built-in support for asynchronous programming. No more callback hell!", border: "border-purple-400" },
                    { emoji: "🌐", title: "Multiplatform", desc: "Share code between Android, iOS, web, and backend. Write once, run everywhere.", border: "border-orange-400" },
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

              {/* ── Kotlin vs Java ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Kotlin vs Java: Side by Side 🔍</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-xs sm:text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Kotlin", "Java"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Null Safety", "✅ Built-in (type system)", "❌ NullPointerException common"],
                        ["Data Classes", "✅ One line (data class)", "❌ Requires boilerplate (equals, hashCode, toString)"],
                        ["Extension Functions", "✅ Add functions to existing classes", "❌ Not available"],
                        ["Coroutines", "✅ Built-in support", "❌ Requires libraries (RxJava, CompletableFuture)"],
                        ["Type Inference", "✅ var/val with inferred types", "❌ Explicit types required"],
                        ["Smart Casts", "✅ Automatic after type check", "❌ Explicit casting required"],
                        ["String Templates", "✅ $variable or ${expression}", "❌ Concatenation only"],
                        ["Default Parameters", "✅ Yes", "❌ Use method overloading"],
                      ].map(([feature, kotlin, java]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{feature}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{kotlin}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{java}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Getting Started ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Getting Started with Kotlin 🚀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  A simple Kotlin program is surprisingly minimal:
                </p>

                <CodeBlock id="helloworld" code={codeHelloWorld} label="Hello World" {...cbp} />

                <ExplainTable
                  rows={[
                    { concept: "fun", explanation: "Keyword to declare a function" },
                    { concept: "main()", explanation: "Entry point of every Kotlin program" },
                    { concept: "println()", explanation: "Prints a line to the console" },
                    { concept: "String templates", explanation: "$variable or ${expression} inside strings" },
                  ]}
                />
              </section>

              {/* ── Variables ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables: val vs var 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Kotlin distinguishes between <strong className="text-gray-900">immutable</strong> and{" "}
                  <strong className="text-gray-900">mutable</strong> variables. This is one of Kotlin's
                  key safety features.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <code className="text-sm font-mono font-bold text-gray-900">val</code>
                    <p className="text-xs text-gray-600 mt-1">Immutable (read-only) — like final in Java</p>
                    <p className="text-xs text-gray-500 mt-2">✓ Cannot be reassigned</p>
                    <p className="text-xs text-gray-500">✓ Thread-safe by default</p>
                    <p className="text-xs text-gray-500">✓ Preferred whenever possible</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
                    <code className="text-sm font-mono font-bold text-gray-900">var</code>
                    <p className="text-xs text-gray-600 mt-1">Mutable — can be changed</p>
                    <p className="text-xs text-gray-500 mt-2">✓ Can be reassigned</p>
                    <p className="text-xs text-gray-500">✓ Use when value changes</p>
                    <p className="text-xs text-gray-500">⚠️ Use sparingly</p>
                  </div>
                </div>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />

                <TipBox emoji="💡" title="Best Practice" color="blue">
                  <strong>Prefer val over var</strong> whenever possible. Immutability makes your code
                  easier to reason about, less prone to bugs, and more thread-safe. Many functional
                  programming concepts rely on immutability!
                </TipBox>
              </section>

              {/* ── Control Flow ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Control Flow: if and when 🔀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  In Kotlin, <code className="bg-gray-200 px-2 py-1 rounded">if</code> and{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded">when</code> are <strong>expressions</strong>,
                  meaning they return values. This leads to much more concise code.
                </p>

                <CodeBlock id="conditions" code={codeConditions} label="Control Flow Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { feature: "if as expression", benefit: "Returns a value, eliminates ternary operator" },
                    { feature: "when expression", benefit: "More powerful than switch, can match ranges, types, conditions" },
                    { feature: "when without argument", benefit: "Acts as a chain of if-else conditions" },
                    { feature: "Smart casts", benefit: "Automatic casting after type checks" },
                  ].map(({ feature, benefit }) => (
                    <div key={feature} className="flex items-start gap-2 p-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      <div>
                        <code className="text-xs font-mono font-bold text-gray-900">{feature}</code>
                        <p className="text-xs text-gray-600 mt-1">{benefit}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Loops ─────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Loops and Ranges 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Kotlin provides flexible loops with ranges, steps, and destructuring.
                </p>

                <CodeBlock id="loops" code={codeLoops} label="Loop Examples" {...cbp} />

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {[
                    { range: "1..5", meaning: "1, 2, 3, 4, 5" },
                    { range: "1 until 5", meaning: "1, 2, 3, 4" },
                    { range: "5 downTo 1", meaning: "5, 4, 3, 2, 1" },
                    { range: "0..10 step 2", meaning: "0, 2, 4, 6, 8, 10" },
                  ].map(({ range, meaning }) => (
                    <div key={range} className="p-2 bg-gray-50 rounded text-center">
                      <code className="text-xs font-mono font-bold text-gray-900">{range}</code>
                      <p className="text-xs text-gray-600 mt-1">{meaning}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Functions ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Functions — Short and Sweet 🎯</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Kotlin functions are incredibly flexible with default parameters, named arguments,
                  single-expression bodies, and higher-order capabilities.
                </p>

                <CodeBlock id="functions" code={codeFunctions} label="Functions Examples" {...cbp} />

                <div className="my-4 p-4 bg-purple-50 rounded-lg">
                  <p className="text-sm font-bold mb-2">🎯 Key Function Features:</p>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
                    <li><strong>Default parameters</strong> — Reduce method overloading</li>
                    <li><strong>Named arguments</strong> — Improve code readability</li>
                    <li><strong>Single-expression functions</strong> — Eliminate braces and return</li>
                    <li><strong>Varargs</strong> — Variable number of arguments</li>
                    <li><strong>Higher-order functions</strong> — Functions as parameters</li>
                    <li><strong>Lambda expressions</strong> — Anonymous functions</li>
                  </ul>
                </div>
              </section>

              {/* ── Null Safety ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Null Safety — Goodbye NullPointerException! 🛡️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Kotlin's type system distinguishes between <strong>nullable</strong> and{" "}
                  <strong>non-nullable</strong> types. This eliminates NullPointerExceptions
                  at compile time — one of Kotlin's most loved features!
                </p>

                <CodeBlock id="nullsafety" code={codeNullSafety} label="Null Safety Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
                  {[
                    { operator: "?. (Safe call)", use: "Calls method only if object is not null, returns null otherwise" },
                    { operator: "?: (Elvis)", use: "Provides a default value when expression is null" },
                    { operator: "!! (Not-null assertion)", use: "Forces treating as non-null (throws exception if null)" },
                    { operator: "?.let { }", use: "Executes block only if value is not null" },
                  ].map(({ operator, use }) => (
                    <div key={operator} className="p-3 bg-gray-50 rounded-lg">
                      <code className="text-xs font-mono font-bold text-gray-900 block mb-1">{operator}</code>
                      <p className="text-xs text-gray-600 m-0">{use}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="⚠️" title="Important" color="red">
                  Use <code className="bg-gray-200 px-1 rounded">!!</code> sparingly! It defeats null safety
                  and can throw NullPointerException. Only use it when you're absolutely sure the value
                  won't be null, or when working with Java libraries that don't respect nullability.
                </TipBox>
              </section>

              {/* ── Object-Oriented Programming ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Object-Oriented Programming in Kotlin 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Kotlin is a full OOP language with classes, inheritance, interfaces, and special
                  features like data classes, sealed classes, and companion objects.
                </p>

                <CodeBlock id="classes" code={codeClasses} label="OOP Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                  {[
                    { type: "Data Class", use: "Automatically generates equals, hashCode, toString, copy" },
                    { type: "Sealed Class", use: "Restricted class hierarchy for exhaustive when expressions" },
                    { type: "Enum Class", use: "Fixed set of constants with optional properties" },
                    { type: "Abstract Class", use: "Cannot be instantiated, may have abstract methods" },
                    { type: "Interface", use: "Contract that classes can implement (multiple inheritance)" },
                    { type: "Object", use: "Singleton pattern — single instance globally" },
                  ].map(({ type, use }) => (
                    <div key={type} className="p-3 bg-gray-50 rounded-lg border-l-4 border-purple-400">
                      <p className="font-bold text-gray-900 text-sm mb-1">{type}</p>
                      <p className="text-xs text-gray-600 m-0">{use}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Collections ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Collections and Functional Operations 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Kotlin's collection API is rich with functional operations like{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded">map</code>,{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded">filter</code>,{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded">reduce</code>, and more.
                </p>

                <CodeBlock id="collections" code={codeCollections} label="Collections Examples" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Operation", "What it does", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["map { }", "Transform each element", "list.map { it * 2 }"],
                        ["filter { }", "Keep elements matching condition", "list.filter { it > 0 }"],
                        ["reduce { }", "Combine elements into single value", "list.reduce { acc, i -> acc + i }"],
                        ["forEach { }", "Perform action on each element", "list.forEach { println(it) }"],
                        ["groupBy { }", "Group elements by key", "list.groupBy { it.first() }"],
                        ["flatMap { }", "Map and flatten", "list.flatMap { listOf(it, it*2) }"],
                      ].map(([op, what, ex]) => (
                        <tr key={op} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold text-xs" style={{ color: ACCENT }}>{op}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{what}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                   licensierad
                  </table>
                    
                   
                </div>
              </section>

              {/* ── Coroutines ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Coroutines — Async Made Easy ⚡</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Coroutines are Kotlin's solution for asynchronous programming. They're lightweight,
                  efficient, and eliminate callback hell.
                </p>

                <CodeBlock id="coroutines" code={codeCoroutines} label="Coroutines Example" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { builder: "launch", use: "Fire and forget — doesn't return a result" },
                    { builder: "async", use: "Returns a Deferred result (use await() to get it)" },
                    { builder: "runBlocking", use: "Bridges non-coroutine to coroutine code" },
                    { dispatcher: "Dispatchers.IO", use: "For network/disk operations" },
                    { dispatcher: "Dispatchers.Main", use: "For UI operations (Android)" },
                    { dispatcher: "Dispatchers.Default", use: "For CPU-intensive work" },
                  ].map(({ builder, use }) => (
                    <div key={builder} className="flex items-start gap-2 p-2">
                      <Zap className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                      <div>
                        <code className="text-xs font-mono font-bold text-gray-900">{builder}</code>
                        <p className="text-xs text-gray-600 mt-1">{use}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <TipBox emoji="⚡" title="Coroutines vs Threads" color="blue">
                  Coroutines are <strong>much lighter than threads</strong>. You can run thousands
                  of coroutines simultaneously without performance issues. They're perfect for
                  network calls, database operations, and any async work!
                </TipBox>
              </section>

              {/* ── Extension Functions ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Extension Functions — Add to Any Class 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Extension functions let you add new functionality to existing classes without
                  inheritance or design patterns like Decorator.
                </p>

                <CodeBlock id="extensions" code={codeExtensions} label="Extension Functions" {...cbp} />

                <div className="my-4 p-4 bg-green-50 rounded-lg">
                  <p className="text-sm font-bold mb-2">✨ Popular Extension Functions in Kotlin Standard Library:</p>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
                    <li><code className="bg-gray-200 px-1 rounded">let</code> — Execute block on non-null object</li>
                    <li><code className="bg-gray-200 px-1 rounded">apply</code> — Configure object and return it</li>
                    <li><code className="bg-gray-200 px-1 rounded">also</code> — Perform additional actions</li>
                    <li><code className="bg-gray-200 px-1 rounded">with</code> — Call multiple methods on same object</li>
                    <li><code className="bg-gray-200 px-1 rounded">run</code> — Combine let and with</li>
                    <li><code className="bg-gray-200 px-1 rounded">takeIf/takeUnless</code> — Filter objects</li>
                  </ul>
                </div>
              </section>

              {/* ── Android Development ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Kotlin for Android Development 📱</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Google announced first-class support for Kotlin on Android in 2017, and since 2019,
                  <strong className="text-gray-900"> Android development is Kotlin-first</strong>.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
                  {[
                    { tech: "Jetpack Compose", desc: "Modern UI toolkit for building native Android UIs", icon: "🎨" },
                    { tech: "ViewModel", desc: "Store and manage UI-related data", icon: "💾" },
                    { tech: "LiveData", desc: "Observable data holder with lifecycle awareness", icon: "👁️" },
                    { tech: "Room", desc: "SQLite abstraction for database operations", icon: "🗄️" },
                    { tech: "Retrofit", desc: "Type-safe HTTP client for API calls", icon: "🌐" },
                    { tech: "Dagger/Hilt", desc: "Dependency injection framework", icon: "💉" },
                  ].map(({ tech, desc, icon }) => (
                    <div
                      key={tech}
                      className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                    >
                      <div className="text-xl mb-1">{icon}</div>
                      <p className="font-bold text-gray-900 text-sm mb-1">{tech}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="📱" title="Android Studio" color="green">
                  <strong>Android Studio has excellent Kotlin support</strong> out of the box!
                  You can convert Java code to Kotlin automatically (Code → Convert Java File to Kotlin File)
                  and mix Java and Kotlin in the same project seamlessly.
                </TipBox>
              </section>

              {/* ── Quick Reference Cheat Sheet ───────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Quick Reference Cheat Sheet 📌</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[380px]">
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
                        ["Variable (immutable)", "val name: Type = value", "val name = \"Alice\""],
                        ["Variable (mutable)", "var name: Type = value", "var count = 0"],
                        ["Nullable type", "Type?", "var name: String? = null"],
                        ["Safe call", "object?.method()", "name?.length"],
                        ["Elvis operator", "?:", "name?.length ?: 0"],
                        ["When expression", "when (value) { ... }", "when (x) { 1 -> \"one\" }"],
                        ["Function", "fun name(params): Return", "fun add(a: Int, b: Int) = a + b"],
                        ["Lambda", "{ params -> body }", "{ x, y -> x + y }"],
                        ["Class", "class Name(params)", "class Person(val name: String)"],
                        ["Data class", "data class Name(...)", "data class User(val id: Int)"],
                        ["List creation", "listOf()", "val list = listOf(1, 2, 3)"],
                        ["For loop", "for (item in collection)", "for (i in 1..10)"],
                      ].map(([concept, syntax, example]) => (
                        <tr key={concept} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-bold text-gray-900 text-xs">{concept}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-700">{syntax}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-500">{example}</td>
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
                      "Kotlin is named after Kotlin Island near St. Petersburg, Russia (like Java is named after Java island).",
                      "JetBrains created Kotlin after 6 years of development before releasing the first stable version in 2016.",
                      "Google announced Kotlin as an official Android language at Google I/O 2017.",
                      "More than 60% of professional Android developers now use Kotlin.",
                      "Kotlin can compile to JavaScript, allowing you to write frontend code in Kotlin.",
                      "Kotlin/Native can compile to iOS, Windows, Linux, macOS, and even WebAssembly.",
                      "The entire Gradle build system is being rewritten in Kotlin (Kotlin DSL).",
                      "Kotlin's null safety feature alone prevents an estimated 1 billion crashes per year!",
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
                  Kotlin HOME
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
                      Try Kotlin Online (Kotlin Playground)
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Use the official Kotlin Playground to experiment with Kotlin code directly in your
                    browser — no installation needed. Perfect for learning the basics!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Kotlin Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Official Kotlin Documentation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    The official Kotlin docs are comprehensive and well-written, with interactive
                    examples, tutorials, and a complete language reference.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Read Official Docs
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

export default KotlinIntroPage;