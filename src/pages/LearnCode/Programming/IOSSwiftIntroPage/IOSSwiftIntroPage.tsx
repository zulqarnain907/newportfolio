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
  Smartphone,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#FF6C00"; // iOS/Swift signature orange

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "iOS Swift Tutorial",
    items: [
      "iOS Swift HOME",
      "iOS Development Intro",
      "Setting Up Xcode",
      "Swift Basics",
      "Swift Variables",
      "Swift Data Types",
      "Swift Optionals",
      "Swift Control Flow",
      "Swift Functions",
      "Swift Closures",
      "Swift Classes & Structs",
      "Swift Protocols",
      "Swift Extensions",
      "Swift Error Handling",
      "SwiftUI Introduction",
      "SwiftUI Views",
      "SwiftUI Layouts",
      "SwiftUI State Management",
      "UIKit Introduction",
      "View Controllers",
      "Storyboards & XIBs",
      "Auto Layout",
      "Table Views",
      "Collection Views",
      "Navigation Controllers",
      "Tab Bar Controllers",
      "Networking with URLSession",
      "JSON Parsing",
      "Core Data",
      "UserDefaults",
      "Keychain Services",
      "Push Notifications",
      "App Lifecycle",
      "App Store Submission",
    ],
  },
  {
    title: "SwiftUI Components",
    items: [
      "Text & Labels",
      "Buttons",
      "Images",
      "TextFields",
      "Lists",
      "NavigationView",
      "TabView",
      "Sheets & Alerts",
      "Animations",
      "Gestures",
      "Previews",
    ],
  },
  {
    title: "UIKit Components",
    items: [
      "UILabel",
      "UIButton",
      "UIImageView",
      "UITextField",
      "UITableView",
      "UICollectionView",
      "UIViewController",
      "UINavigationController",
      "UITabBarController",
    ],
  },
  {
    title: "iOS Resources",
    items: [
      "Apple Documentation",
      "Hacking with Swift",
      "Swift.org",
      "iOS Dev Weekly",
      "WWDC Videos",
      "Swift Package Index",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHelloWorld = `// Your first iOS Swift code
import SwiftUI

struct ContentView: View {
    var body: some View {
        VStack {
            Image(systemName: "iphone")
                .imageScale(.large)
                .foregroundStyle(.tint)
            Text("Hello, iOS World!")
                .font(.title)
                .fontWeight(.bold)
                .padding()
            Text("Welcome to iOS Development")
                .foregroundColor(.gray)
        }
        .padding()
    }
}

#Preview {
    ContentView()
}`;

const codeVariables = `// Variables (can change)
var score = 100
score = 200  // ✅ OK

var name: String = "Alice"
var age: Int = 25
var price: Double = 19.99
var isActive: Bool = true

// Constants (cannot change)
let birthYear = 1995
// birthYear = 1996  // ❌ Error!

// Type inference (Swift figures it out)
var city = "San Francisco"  // String
var temperature = 72        // Int
var pi = 3.14159           // Double

// String interpolation
let user = "Alice"
let message = "Hello, \\(user)!"  // "Hello, Alice!"

// Multi-line strings
let poem = """
Roses are red,
Violets are blue,
Swift is awesome,
And so are you!
"""

// Emojis in strings (iOS loves emojis!)
let iosApp = "📱 Build amazing apps!"`;

const codeOptionals = `// Optionals - handle missing values safely
var middleName: String? = "James"
middleName = nil  // ✅ Allowed

// Safe unwrapping with if-let
if let name = middleName {
    print("Middle name is \\(name)")
} else {
    print("No middle name")
}

// Guard statement (early exit)
func greetUser(_ name: String?) {
    guard let unwrappedName = name else {
        print("No name provided")
        return
    }
    print("Hello, \\(unwrappedName)!")
}

// Nil coalescing operator
let displayName = middleName ?? "Anonymous"

// Optional chaining
struct Person {
    var pet: Pet?
}

struct Pet {
    var name: String
}

let person = Person(pet: Pet(name: "Max"))
let petName = person.pet?.name  // Optional("Max")

// Force unwrap (use carefully!)
let url = URL(string: "https://apple.com")!  // We know it's valid

// Implicitly unwrapped optional
var userAge: Int! = nil
// userAge = 25  // Uncomment to set value
// print(userAge + 5)  // Would crash if nil!`;

const codeControlFlow = `// If-else statements
let temperature = 25

if temperature > 30 {
    print("It's hot outside! ☀️")
} else if temperature > 20 {
    print("It's nice weather! 🌤️")
} else {
    print("It's cold! ❄️")
}

// Switch statement (no break needed!)
let grade = "B"

switch grade {
case "A":
    print("Excellent!")
case "B":
    print("Good job!")
case "C":
    print("Fair")
default:
    print("Keep trying!")
}

// Switch with ranges
let score = 85

switch score {
case 0..<60:
    print("F")
case 60..<70:
    print("D")
case 70..<80:
    print("C")
case 80..<90:
    print("B")
case 90...100:
    print("A")
default:
    print("Invalid score")
}

// Ternary operator
let age = 18
let canVote = age >= 18 ? "Yes" : "No"`;

const codeLoops = `// For-in loops
let names = ["Alice", "Bob", "Charlie"]

for name in names {
    print("Hello, \\(name)!")
}

// For loop with ranges
for i in 1...5 {
    print("Count: \\(i)")  // 1, 2, 3, 4, 5
}

// Half-open range
for i in 0..<5 {
    print("Index: \\(i)")  // 0, 1, 2, 3, 4
}

// Loop with where clause
for i in 1...10 where i % 2 == 0 {
    print("\\(i) is even")
}

// While loop
var count = 3
while count > 0 {
    print("\\(count)...")
    count -= 1
}
print("Go! 🚀")

// Repeat-while (do-while)
var attempts = 0
repeat {
    attempts += 1
    print("Attempt \\(attempts)")
} while attempts < 3

// Enumerated loops (with index)
let fruits = ["Apple", "Banana", "Orange"]
for (index, fruit) in fruits.enumerated() {
    print("\\(index): \\(fruit)")
}`;

const codeFunctions = `// Basic function
func greet(name: String) -> String {
    return "Hello, \\(name)!"
}

let message = greet(name: "Alice")

// Function with multiple parameters
func calculateArea(length: Double, width: Double) -> Double {
    return length * width
}

let area = calculateArea(length: 5, width: 3)

// External vs internal parameter names
func sayHello(to name: String) {
    print("Hello, \\(name)!")
}
sayHello(to: "Alice")  // External name 'to'

// Omitting parameter names
func multiply(_ a: Int, _ b: Int) -> Int {
    return a * b
}
let result = multiply(5, 3)  // No parameter names needed!

// Default parameter values
func greetUser(name: String = "Guest") {
    print("Welcome, \\(name)!")
}
greetUser()  // "Welcome, Guest!"
greetUser(name: "Alice")  // "Welcome, Alice!"

// Variadic parameters
func sum(_ numbers: Int...) -> Int {
    var total = 0
    for number in numbers {
        total += number
    }
    return total
}
let total = sum(1, 2, 3, 4, 5)  // 15

// In-out parameters (modify outside)
func swapValues(_ a: inout Int, _ b: inout Int) {
    let temp = a
    a = b
    b = temp
}
var x = 5, y = 10
swap(&x, &y)  // x=10, y=5`;

const codeClassesAndStructs = `// STRUCT (value type - copied)
struct Car {
    var brand: String
    var year: Int
    
    // Structs get automatic memberwise initializer
    func description() -> String {
        return "\\(brand) from \\(year)"
    }
    
    // Mutating method (can modify properties)
    mutating func updateYear(to newYear: Int) {
        year = newYear
    }
}

var myCar = Car(brand: "Tesla", year: 2023)
var anotherCar = myCar  // Creates a COPY
anotherCar.brand = "BMW"
print(myCar.brand)      // "Tesla" (original unchanged)

// CLASS (reference type - shared)
class Animal {
    var name: String
    var age: Int
    
    // Classes need explicit initializer
    init(name: String, age: Int) {
        self.name = name
        self.age = age
    }
    
    func speak() {
        print("\\(name) makes a sound")
    }
    
    deinit {
        print("\\(name) is being deinitialized")
    }
}

var dog = Animal(name: "Rex", age: 3)
var sameDog = dog  // Points to SAME object
sameDog.name = "Max"
print(dog.name)     // "Max" (original changed!)

// Inheritance
class Dog: Animal {
    var breed: String
    
    init(name: String, age: Int, breed: String) {
        self.breed = breed
        super.init(name: name, age: age)
    }
    
    override func speak() {
        print("\\(name) says: Woof! 🐕")
    }
}

// Computed properties
struct Circle {
    var radius: Double
    
    var area: Double {
        return Double.pi * radius * radius
    }
    
    var diameter: Double {
        get {
            return radius * 2
        }
        set {
            radius = newValue / 2
        }
    }
}`;

const codeProtocols = `// Protocol definition
protocol Vehicle {
    var speed: Int { get set }
    var description: String { get }
    func drive()
    func honk() -> String
}

// Protocol extension (default implementation)
extension Vehicle {
    func honk() -> String {
        return "Beep beep!"
    }
}

// Class conforming to protocol
class Bicycle: Vehicle {
    var speed = 0
    var description: String {
        return "A bicycle moving at \\(speed) km/h"
    }
    
    func drive() {
        print("Pedaling the bicycle")
    }
}

// Struct conforming to protocol
struct Motorcycle: Vehicle {
    var speed = 0
    var description: String {
        return "A motorcycle at \\(speed) km/h"
    }
    
    func drive() {
        print("Revving the motorcycle engine")
    }
}

// Protocol as type
let vehicles: [Vehicle] = [Bicycle(), Motorcycle()]

// Protocol inheritance
protocol ElectricVehicle: Vehicle {
    var batteryLevel: Int { get set }
    func charge()
}

// Protocol composition
protocol Flyable {
    func fly()
}

protocol Swimmable {
    func swim()
}

typealias Amphibious = Flyable & Swimmable

// Delegation pattern
protocol DataLoaderDelegate: AnyObject {
    func dataLoaderDidFinishLoading(data: String)
    func dataLoaderDidFailWithError(error: Error)
}

class DataLoader {
    weak var delegate: DataLoaderDelegate?
    
    func loadData() {
        // Simulate network request
        let data = "Loaded data"
        delegate?.dataLoaderDidFinishLoading(data: data)
    }
}`;

const codeSwiftUI = `// SwiftUI - Modern iOS UI Framework
import SwiftUI

// Basic view
struct ContentView: View {
    var body: some View {
        VStack {
            Text("Hello, SwiftUI!")
                .font(.largeTitle)
                .fontWeight(.bold)
                .foregroundColor(.blue)
            
            Button("Tap Me") {
                print("Button tapped!")
            }
            .padding()
            .background(Color.blue)
            .foregroundColor(.white)
            .cornerRadius(10)
        }
    }
}

// State management
struct CounterView: View {
    @State private var count = 0
    
    var body: some View {
        VStack {
            Text("Count: \\(count)")
                .font(.title)
            
            HStack {
                Button("Decrease") {
                    count -= 1
                }
                .padding()
                .background(Color.red)
                .foregroundColor(.white)
                .cornerRadius(8)
                
                Button("Increase") {
                    count += 1
                }
                .padding()
                .background(Color.green)
                .foregroundColor(.white)
                .cornerRadius(8)
            }
        }
    }
}

// Lists and navigation
struct TodoListView: View {
    @State private var todos = ["Buy groceries", "Walk dog", "Learn SwiftUI"]
    
    var body: some View {
        NavigationView {
            List(todos, id: \\.self) { todo in
                HStack {
                    Image(systemName: "circle")
                    Text(todo)
                }
            }
            .navigationTitle("My Todos")
            .toolbar {
                Button("Add") {
                    todos.append("New todo")
                }
            }
        }
    }
}

// Observable objects
class UserSettings: ObservableObject {
    @Published var username = "Guest"
    @Published var isLoggedIn = false
}

struct ProfileView: View {
    @ObservedObject var settings = UserSettings()
    
    var body: some View {
        VStack {
            Text("Welcome, \\(settings.username)")
            TextField("Enter username", text: $settings.username)
                .textFieldStyle(RoundedBorderTextFieldStyle())
                .padding()
        }
    }
}`;

const codeNetworking = `// URLSession networking
import Foundation

// Define model
struct Post: Codable {
    let id: Int
    let title: String
    let body: String
}

// GET request
func fetchPosts() {
    guard let url = URL(string: "https://jsonplaceholder.typicode.com/posts") else {
        print("Invalid URL")
        return
    }
    
    let task = URLSession.shared.dataTask(with: url) { data, response, error in
        if let error = error {
            print("Error: \\(error)")
            return
        }
        
        guard let data = data else {
            print("No data received")
            return
        }
        
        do {
            let posts = try JSONDecoder().decode([Post].self, from: data)
            print("Fetched \\(posts.count) posts")
        } catch {
            print("Decoding error: \\(error)")
        }
    }
    task.resume()
}

// POST request
func createPost(title: String, body: String) {
    guard let url = URL(string: "https://jsonplaceholder.typicode.com/posts") else {
        return
    }
    
    var request = URLRequest(url: url)
    request.httpMethod = "POST"
    request.setValue("application/json", forHTTPHeaderField: "Content-Type")
    
    let postData = ["title": title, "body": body, "userId": 1]
    request.httpBody = try? JSONSerialization.data(withJSONObject: postData)
    
    let task = URLSession.shared.dataTask(with: request) { data, response, error in
        if let data = data {
            print("Post created successfully")
        }
    }
    task.resume()
}

// Async/await (iOS 15+)
func fetchPostsAsync() async throws -> [Post] {
    let url = URL(string: "https://jsonplaceholder.typicode.com/posts")!
    let (data, _) = try await URLSession.shared.data(from: url)
    return try JSONDecoder().decode([Post].self, from: data)
}

// Using async/await
Task {
    do {
        let posts = try await fetchPostsAsync()
        print("Loaded \\(posts.count) posts")
    } catch {
        print("Failed to load: \\(error)")
    }
}`;

const codeCoreData = `// Core Data setup and usage
import CoreData

// Core Data model entity
// User entity with attributes: name, email, age

// Create persistent container
let container = NSPersistentContainer(name: "MyAppModel")
container.loadPersistentStores { description, error in
    if let error = error {
        print("Core Data failed to load: \\(error)")
    }
}

// Save data
func saveUser(name: String, email: String, age: Int16) {
    let context = container.viewContext
    let user = User(context: context)
    user.name = name
    user.email = email
    user.age = age
    
    do {
        try context.save()
        print("User saved successfully")
    } catch {
        print("Failed to save user: \\(error)")
    }
}

// Fetch data
func fetchUsers() -> [User] {
    let context = container.viewContext
    let request: NSFetchRequest<User> = User.fetchRequest()
    
    // Add sorting
    request.sortDescriptors = [NSSortDescriptor(key: "name", ascending: true)]
    
    // Add predicate (filter)
    request.predicate = NSPredicate(format: "age > %d", 18)
    
    do {
        let users = try context.fetch(request)
        return users
    } catch {
        print("Failed to fetch users: \\(error)")
        return []
    }
}

// Update data
func updateUser(user: User, newName: String) {
    user.name = newName
    
    do {
        try user.managedObjectContext?.save()
        print("User updated")
    } catch {
        print("Failed to update: \\(error)")
    }
}

// Delete data
func deleteUser(user: User) {
    let context = user.managedObjectContext
    context?.delete(user)
    
    do {
        try context?.save()
        print("User deleted")
    } catch {
        print("Failed to delete: \\(error)")
    }
}

// @FetchRequest in SwiftUI
struct UserListView: View {
    @FetchRequest(
        sortDescriptors: [NSSortDescriptor(keyPath: \User.name, ascending: true)],
        predicate: NSPredicate(format: "age >= %d", 18),
        animation: .default
    ) var users: FetchedResults<User>
    
    var body: some View {
        List(users, id: \\.self) { user in
            VStack(alignment: .leading) {
                Text(user.name ?? "Unknown")
                    .font(.headline)
                Text(user.email ?? "No email")
                    .font(.caption)
            }
        }
    }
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
            Try in Swift Playgrounds »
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
const IOSSwiftIntroPage = () => {
  const [activeItem, setActiveItem] = useState("iOS Swift HOME");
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
          title="iOS Swift Tutorial"
          icon={<Smartphone className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#FF6C00]"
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
              <span>iOS</span>
              <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Swift Introduction</span>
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
                iOS HOME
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
                iOS Development with Swift
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Build amazing iOS apps using Swift — Apple's powerful and
                intuitive programming language! 📱
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Start Your iOS Journey Here!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Learn how to create apps for iPhone, iPad, Mac, and Apple
                    Watch. No prior iOS experience required. Swift is designed
                    to be your first programming language — clean, safe, and
                    expressive. Let's build something amazing together!
                  </p>
                </div>
              </div>

              {/* ── What is iOS Development ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is iOS Development? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">iOS Development</strong> is the
                    process of creating applications for Apple's iOS operating
                    system — the software that runs on iPhones and iPads. Apps
                    are built using <strong className="text-gray-900">Swift</strong>{" "}
                    (Apple's modern programming language) or Objective-C.
                  </p>
                  <p>
                    iOS developers use <strong className="text-gray-900">Xcode</strong>,
                    Apple's integrated development environment (IDE), to write code,
                    design interfaces, test apps, and submit them to the App Store.
                    With over 1.5 billion active iOS devices worldwide, iOS
                    development is a valuable and rewarding skill.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏗️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Think of iOS development like being an architect and builder
                    for digital homes. Xcode is your workshop with all the tools.
                    Swift is the language you use to give instructions. Your app
                    is the final building that millions of people can visit
                    through the App Store!
                  </p>
                </div>
              </section>

              {/* ── Why iOS Development ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Develop for iOS? ⭐</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  {[
                    { 
                      title: "Massive User Base", 
                      desc: "Over 1.5 billion active iOS devices worldwide. Huge potential audience for your apps.", 
                      icon: "👥" 
                    },
                    { 
                      title: "High Engagement", 
                      desc: "iOS users spend more money on apps and engage more frequently than other platforms.", 
                      icon: "💰" 
                    },
                    { 
                      title: "Modern Language", 
                      desc: "Swift is clean, safe, and fast. One of the most loved programming languages.", 
                      icon: "⚡" 
                    },
                    { 
                      title: "Great Tools", 
                      desc: "Xcode is powerful and free. SwiftUI makes UI development a joy.", 
                      icon: "🛠️" 
                    },
                    { 
                      title: "Strong Community", 
                      desc: "Huge developer community, excellent documentation, and WWDC every year.", 
                      icon: "👨‍💻" 
                    },
                    { 
                      title: "Monetization", 
                      desc: "App Store, in-app purchases, subscriptions — multiple ways to earn.", 
                      icon: "💵" 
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

              {/* ── Hello World ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Your First iOS App — Hello World! 🌍</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Every iOS journey starts with a simple "Hello World" app.
                  Here's what it looks like in SwiftUI — Apple's modern UI framework.
                </p>

                <CodeBlock id="helloworld" code={codeHelloWorld} label="Hello World App" {...cbp} />

                <TipBox emoji="📱" title="SwiftUI vs UIKit" color="blue">
                  <strong>SwiftUI</strong> is Apple's newest framework (2019+) — declarative, modern, and
                  easier for beginners. <strong>UIKit</strong> is the traditional framework (2007+) — more
                  mature and still widely used. Learn SwiftUI first, then UIKit for job opportunities!
                </TipBox>
              </section>

              {/* ── Swift Variables ──────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Swift Variables & Constants 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  In Swift, use <code className="bg-gray-200 px-2 py-1 rounded text-sm">var</code> for
                  values that change and <code className="bg-gray-200 px-2 py-1 rounded text-sm">let</code>
                  for values that stay constant. Swift is type-safe but uses type inference.
                </p>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "var", meaning: "Variable — value can change." },
                    { keyword: "let", meaning: "Constant — value cannot change." },
                    { keyword: ": Type", meaning: "Type annotation (optional, Swift often infers)." },
                    { keyword: "\\()", meaning: "String interpolation — embed values in strings." },
                  ]}
                />
              </section>

              {/* ── Optionals ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Optionals — Handling Missing Data ❓</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Optionals are Swift's solution to the "null pointer" problem.
                  An optional either contains a value or is <code className="bg-gray-200 px-2 py-1 rounded text-sm">nil</code>.
                  You must unwrap it safely before use.
                </p>

                <CodeBlock id="optionals" code={codeOptionals} label="Optionals Example" {...cbp} />

                <TipBox emoji="⚠️" title="Safety First" color="red">
                  Avoid force unwrapping (<code className="bg-gray-200 px-1 rounded">!</code>) unless you're
                  100% sure the value exists. It will crash your app if the optional is nil!
                  Always prefer <code className="bg-gray-200 px-1 rounded">if-let</code> or{" "}
                  <code className="bg-gray-200 px-1 rounded">guard let</code>.
                </TipBox>
              </section>

              {/* ── Control Flow ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Control Flow — Decision Making 🚦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Use <code className="bg-gray-200 px-2 py-1 rounded text-sm">if</code>,{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">else</code>, and{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">switch</code> to control
                  the flow of your app based on conditions.
                </p>

                <CodeBlock id="controlflow" code={codeControlFlow} label="Control Flow Example" {...cbp} />
              </section>

              {/* ── Loops ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Loops — Repeating Actions 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Loops let you run code multiple times. Swift provides
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">for-in</code>,{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">while</code>, and{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">repeat-while</code> loops.
                </p>

                <CodeBlock id="loops" code={codeLoops} label="Loops Example" {...cbp} />
              </section>

              {/* ── Functions ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Functions — Reusable Code 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Functions are reusable blocks of code. Swift functions are
                  powerful with features like external parameter names, default
                  values, and variadic parameters.
                </p>

                <CodeBlock id="functions" code={codeFunctions} label="Functions Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "func", meaning: "Declare a function." },
                    { keyword: "->", meaning: "Specifies the return type." },
                    { keyword: "_", meaning: "Omits external parameter name." },
                    { keyword: "inout", meaning: "Parameter that can be modified outside the function." },
                  ]}
                />
              </section>

              {/* ── Classes vs Structs ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Classes vs Structs — Choosing the Right Type 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Both classes and structs can store properties and methods, but
                  they behave differently. Choose based on your needs.
                </p>

                <CodeBlock id="classesstructs" code={codeClassesAndStructs} label="Classes vs Structs" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  <div className="p-4 rounded-lg border-l-4 border-green-400 bg-green-50">
                    <p className="font-bold text-gray-900 mb-1">✅ Use Structs When:</p>
                    <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
                      <li>You want value semantics (copied, not shared)</li>
                      <li>Data is relatively small and simple</li>
                      <li>You don't need inheritance</li>
                      <li>Working with SwiftUI (prefers structs)</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border-l-4 border-blue-400 bg-blue-50">
                    <p className="font-bold text-gray-900 mb-1">✅ Use Classes When:</p>
                    <ul className="text-xs text-gray-600 space-y-1 list-disc pl-4">
                      <li>You need reference semantics (shared data)</li>
                      <li>Working with UIKit (many UIKit classes)</li>
                      <li>You need inheritance</li>
                      <li>Using deinitializers</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* ── Protocols ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Protocols — Defining Contracts 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Protocols define a blueprint of methods and properties. They
                  enable protocol-oriented programming, a powerful alternative
                  to class inheritance.
                </p>

                <CodeBlock id="protocols" code={codeProtocols} label="Protocols Example" {...cbp} />

                <TipBox emoji="🎯" title="Protocol-Oriented Programming" color="green">
                  Swift encourages protocols over inheritance. They're more flexible —
                  a type can conform to multiple protocols, making your code more
                  modular and testable!
                </TipBox>
              </section>

              {/* ── SwiftUI ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>SwiftUI — Modern UI Framework 🎨</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  SwiftUI is Apple's declarative UI framework. You describe what
                  your UI should look like and SwiftUI handles the rest. It works
                  across all Apple platforms (iOS, macOS, watchOS, tvOS).
                </p>

                <CodeBlock id="swiftui" code={codeSwiftUI} label="SwiftUI Examples" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                  {[
                    { name: "@State", use: "Local view state", example: "Button taps, text field input" },
                    { name: "@Binding", use: "Two-way connection", example: "Child view modifying parent state" },
                    { name: "@ObservedObject", use: "External object", example: "ViewModel, data model" },
                    { name: "@EnvironmentObject", use: "Shared throughout", example: "User settings, theme" },
                    { name: "@Published", use: "Observable property", example: "Properties that trigger UI updates" },
                  ].map(({ name, use, example }) => (
                    <div
                      key={name}
                      className="p-3 rounded-lg border-l-4 border-purple-400 bg-gray-50"
                    >
                      <p className="font-bold text-gray-900 font-mono text-xs mb-0.5">{name}</p>
                      <p className="text-xs text-gray-700">{use}</p>
                      <p className="text-xs text-gray-500 mt-1">📱 {example}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Networking ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Networking & APIs 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Most modern apps communicate with servers. Use URLSession to
                  make network requests and Codable to parse JSON responses.
                </p>

                <CodeBlock id="networking" code={codeNetworking} label="Networking Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "URLSession", meaning: "Manages network requests." },
                    { keyword: "Codable", meaning: "Protocol for encoding/decoding data (usually JSON)." },
                    { keyword: "JSONDecoder", meaning: "Converts JSON to Swift objects." },
                    { keyword: "async/await", meaning: "Modern concurrency (iOS 15+)." },
                  ]}
                />
              </section>

              {/* ── Core Data ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Core Data — Persistent Storage 💾</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Core Data is Apple's framework for managing object graphs and
                  persisting data locally on the device.
                </p>

                <CodeBlock id="coredata" code={codeCoreData} label="Core Data Example" {...cbp} />

                <TipBox emoji="💡" title="Storage Options" color="yellow">
                  • <strong>UserDefaults</strong>: Small amounts of user preferences<br />
                  • <strong>Keychain</strong>: Secure data (passwords, tokens)<br />
                  • <strong>Core Data</strong>: Complex data models, relationships<br />
                  • <strong>File System</strong>: Documents, images, large files
                </TipBox>
              </section>

              {/* ── App Store Submission ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>App Store Submission 📦</SectionHeading>
                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    Publishing your app to the App Store involves several steps:
                  </p>
                </div>

                <div className="mt-6 space-y-3">
                  {[
                    { step: "1", title: "Join Apple Developer Program", desc: "$99/year. Gives you ability to distribute on App Store." },
                    { step: "2", title: "Prepare Your App", desc: "Test thoroughly, create icons, screenshots, and app description." },
                    { step: "3", title: "Archive & Upload", desc: "Use Xcode to archive your app and upload to App Store Connect." },
                    { step: "4", title: "Configure in App Store Connect", desc: "Set pricing, availability, and submit for review." },
                    { step: "5", title: "App Review", desc: "Apple reviews your app (typically 24-48 hours)." },
                    { step: "6", title: "Release!", desc: "Once approved, your app goes live on the App Store!" },
                  ].map(({ step, title, desc }) => (
                    <div
                      key={step}
                      className="flex items-start gap-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold shrink-0"
                        style={{ backgroundColor: ACCENT }}
                      >
                        {step}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm mb-1">{title}</h4>
                        <p className="text-xs text-gray-600 m-0">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── iOS Development Tools ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Essential iOS Tools 🛠️</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "Xcode", use: "Primary IDE for iOS development", type: "Required" },
                    { name: "Swift Playgrounds", use: "Learn and experiment with Swift", type: "Learning" },
                    { name: "Simulator", use: "Test apps without physical device", type: "Testing" },
                    { name: "Instruments", use: "Performance profiling", type: "Optimization" },
                    { name: "TestFlight", use: "Beta testing", type: "Distribution" },
                    { name: "App Store Connect", use: "Manage apps and submissions", type: "Publishing" },
                  ].map(({ name, use, type }) => (
                    <div
                      key={name}
                      className="flex items-start gap-3 p-3 sm:p-4 rounded-lg border-l-4 border-blue-400 bg-gray-50 hover:bg-white hover:shadow-sm transition-all"
                    >
                      <div className="shrink-0 mt-0.5">
                        <span
                          className="px-2 py-0.5 rounded text-xs font-bold text-white whitespace-nowrap"
                          style={{ backgroundColor: ACCENT }}
                        >
                          {type}
                        </span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                        <p className="text-xs text-gray-600 m-0">{use}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Learning Resources ───────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Learning Resources 📚</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "Apple Documentation", url: "developer.apple.com", desc: "Official docs and guides" },
                    { name: "Hacking with Swift", url: "hackingwithswift.com", desc: "Free tutorials and projects" },
                    { name: "Swift.org", url: "swift.org", desc: "Open source Swift" },
                    { name: "WWDC", url: "developer.apple.com/wwdc", desc: "Annual Apple developer conference" },
                    { name: "Stanford CS193p", url: "cs193p.sites.stanford.edu", desc: "Free iOS course" },
                    { name: "Ray Wenderlich", url: "raywenderlich.com", desc: "Tutorials and books" },
                  ].map(({ name, url, desc }) => (
                    <div
                      key={name}
                      className="p-3 rounded-lg border-l-4 border-green-400 bg-gray-50"
                    >
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{name}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                      <p className="text-xs text-blue-600 mt-1">{url}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── iOS Cheatsheet ───────────────────────────────────────────── */}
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
                        ["Variable", "var name = value", "var score = 100"],
                        ["Constant", "let name = value", "let maxScore = 1000"],
                        ["Optional", "Type?", "var name: String?"],
                        ["Function", "func name() -> Type", "func greet() -> String"],
                        ["Class", "class Name { }", "class Person { }"],
                        ["Struct", "struct Name { }", "struct User { }"],
                        ["Protocol", "protocol Name { }", "protocol Vehicle { }"],
                        ["Closure", "{ (params) -> Type in code }", "{ $0 + $1 }"],
                        ["Guard", "guard condition else { }", "guard let x = y else { return }"],
                        ["SwiftUI View", "var body: some View { }", "Text(\"Hello\")"],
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
                      "The App Store launched in 2008 with just 500 apps. Today, there are over 2 million!",
                      "Swift was introduced at WWDC 2014 and became open source in 2015.",
                      "iOS developers earn an average of $120,000+ per year in the US.",
                      "The first iPhone didn't have an App Store — apps were web-based!",
                      "SwiftUI was announced at WWDC 2019 and revolutionized iOS development.",
                      "Apple's App Store ecosystem facilitated over $1 trillion in commerce in 2022.",
                      "Swift consistently ranks as one of the fastest-growing programming languages.",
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
                  iOS HOME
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
                      Try Swift Playgrounds
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run Swift code in your browser — no Xcode required!
                    Perfect for beginners learning Swift fundamentals.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Swift Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      iOS Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for iOS developer interviews with common Swift
                    questions, system design problems, and practical exercises.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Interview Prep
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

export default IOSSwiftIntroPage;