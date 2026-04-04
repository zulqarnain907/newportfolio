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
  Shield,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#CE412B"; // Rust's signature orange-red

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Rust Tutorial",
    items: [
      "Rust HOME",
      "Rust Introduction",
      "Rust Installation",
      "Rust Hello World",
      "Rust Syntax",
      "Rust Variables",
      "Rust Constants",
      "Rust Data Types",
      "Rust Type Inference",
      "Rust Shadowing",
      "Rust Functions",
      "Rust Comments",
      "Rust Control Flow",
      "Rust Loops",
      "Rust Ownership",
      "Rust References",
      "Rust Borrowing",
      "Rust Slices",
      "Rust Structs",
      "Rust Enums",
      "Rust Pattern Matching",
      "Rust Option & Result",
      "Rust Vectors",
      "Rust Strings",
      "Rust Hash Maps",
      "Rust Error Handling",
      "Rust Generics",
      "Rust Traits",
      "Rust Lifetimes",
      "Rust Closures",
      "Rust Iterators",
      "Rust Smart Pointers",
      "Rust Concurrency",
      "Rust Testing",
    ],
  },
  {
    title: "Rust Standard Library",
    items: [
      "std::collections",
      "std::io",
      "std::fs",
      "std::path",
      "std::thread",
      "std::sync",
      "std::net",
      "std::time",
      "std::rc",
      "std::cell",
    ],
  },
  {
    title: "Rust References",
    items: [
      "Rust Keywords",
      "Rust Operators",
      "Rust Macros",
      "Cargo Commands",
      "Rust Edition Guide",
    ],
  },
  {
    title: "Rust Examples",
    items: [
      "Rust Examples",
      "Rust Playground",
      "Rust Quiz",
      "Rust Exercises",
      "Rust Certificate",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeVariables = `// Immutable variable (default)
let x = 5;
// x = 6;  // ❌ Error! Cannot change immutable variable

// Mutable variable
let mut y = 10;
y = 15;  // ✅ Works!

// Type annotation
let z: i32 = 42;

// Shadowing (redeclare variable)
let name = "Alice";
let name = name.len();  // Now name is a number!

// Multiple variables
let (a, b) = (1, 2);

// Constants (always immutable, must have type)
const MAX_POINTS: u32 = 100_000;`;

const codeDataTypes = `// Integer types
let a: i8 = -128;      // -128 to 127
let b: u8 = 255;       // 0 to 255
let c: i32 = 42;       // Most common
let d: u64 = 1_000_000; // Underscores for readability
let e: isize = 10;     // Depends on CPU (64-bit on 64-bit systems)

// Floating point
let f: f32 = 3.14;
let g: f64 = 2.71828;  // Default

// Boolean
let is_active: bool = true;

// Character (Unicode!)
let heart: char = '❤';
let letter: char = 'A';

// Type inference
let number = 42;        // i32 by default
let price = 19.99;      // f64 by default
let flag = true;        // bool

// Type conversion (explicit only!)
let int_val = 42;
let float_val = int_val as f64;  // Casting with 'as'`;

const codeOwnership = `// OWNERSHIP RULES:
// 1. Each value has a variable that's its owner
// 2. Only one owner at a time
// 3. When owner goes out of scope, value is dropped

// Simple ownership
let s1 = String::from("hello");
let s2 = s1;  // s1 is MOVED to s2 (not copied!)
// println!("{}", s1);  // ❌ Error! s1 no longer valid

// Clone (expensive copy)
let s3 = String::from("world");
let s4 = s3.clone();  // Deep copy
println!("{}", s3);   // ✅ Works!

// Types that are Copy (stack-only)
let x = 5;
let y = x;  // x is COPIED (integers are simple)
println!("{}", x);  // ✅ Works!

// Functions and ownership
fn take_ownership(s: String) {
    println!("{}", s);
}  // s dropped here

fn make_copy(n: i32) {
    println!("{}", n);
}

let s = String::from("hello");
take_ownership(s);  // s moved to function
// println!("{}", s);  // ❌ Error!

let num = 42;
make_copy(num);  // num is copied
println!("{}", num);  // ✅ Works!`;

const codeBorrowing = `// Borrowing with references (&)
fn calculate_length(s: &String) -> usize {
    s.len()  // s is a reference, not owned
}  // s goes out of scope, but nothing dropped

let s1 = String::from("hello");
let len = calculate_length(&s1);  // Pass reference
println!("'{}' has length {}", s1, len);  // s1 still usable!

// Mutable references
fn change(s: &mut String) {
    s.push_str(", world");
}

let mut s = String::from("hello");
change(&mut s);
println!("{}", s);  // "hello, world"

// RULES FOR REFERENCES:
// 1. At any time, you can have EITHER one mutable reference
// 2. OR any number of immutable references
// 3. References must always be valid (no dangling)

// Multiple immutable references (allowed)
let s = String::from("hello");
let r1 = &s;
let r2 = &s;
println!("{} {}", r1, r2);  // ✅ Works

// One mutable reference (allowed)
let mut s = String::from("hello");
let r = &mut s;
r.push_str(" world");
println!("{}", r);  // ✅ Works

// Mutable + immutable together (❌ NOT allowed)
let mut s = String::from("hello");
let r1 = &s;        // immutable borrow
let r2 = &mut s;    // mutable borrow - ERROR!
// println!("{}", r1);  // Can't use r1 after mutable borrow`;

const codeSlices = `// Slices - references to a portion of a collection

// String slices
let s = String::from("hello world");
let hello = &s[0..5];    // "hello"
let world = &s[6..11];   // "world"
let whole = &s[..];       // "hello world"

// Array slices
let arr = [1, 2, 3, 4, 5];
let slice = &arr[1..4];  // [2, 3, 4]

// Function that uses slices (more flexible)
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    &s[..]
}

let my_string = String::from("hello world");
let word = first_word(&my_string);  // Works with &String
let word2 = first_word("hello world");  // Works with string literal!`;

const codeStructs = `// Define a struct
struct User {
    username: String,
    email: String,
    age: u32,
    active: bool,
}

// Create an instance
let user1 = User {
    username: String::from("alice"),
    email: String::from("alice@example.com"),
    age: 25,
    active: true,
};

// Access fields
println!("Username: {}", user1.username);

// Mutable struct
let mut user2 = User {
    username: String::from("bob"),
    email: String::from("bob@example.com"),
    age: 30,
    active: true,
};
user2.age = 31;

// Struct update syntax (move, not copy!)
let user3 = User {
    email: String::from("new@example.com"),
    ..user1  // remaining fields from user1
};  // user1 is no longer valid!

// Tuple structs
struct Color(i32, i32, i32);
struct Point(i32, i32, i32);

let black = Color(0, 0, 0);
let origin = Point(0, 0, 0);

// Unit-like struct (no fields)
struct AlwaysEqual;
let subject = AlwaysEqual;

// Methods with impl
impl Rectangle {
    // Method (takes &self)
    fn area(&self) -> u32 {
        self.width * self.height
    }
    
    // Method with mutable self
    fn scale(&mut self, factor: u32) {
        self.width *= factor;
        self.height *= factor;
    }
    
    // Associated function (no self, like constructor)
    fn square(size: u32) -> Rectangle {
        Rectangle {
            width: size,
            height: size,
        }
    }
}`;

const codeEnums = `// Define an enum
enum IpAddrKind {
    V4,
    V6,
}

// Enum with data
enum IpAddr {
    V4(String),
    V6(String),
}

enum Message {
    Quit,                       // No data
    Move { x: i32, y: i32 },   // Named fields
    Write(String),              // Tuple
    ChangeColor(u8, u8, u8),   // Tuple
}

// Methods on enums
impl Message {
    fn call(&self) {
        // method body
    }
}

let msg = Message::Write(String::from("hello"));
msg.call();

// Option<T> enum (instead of null!)
enum Option<T> {
    Some(T),
    None,
}

// Using Option
let some_number = Some(5);
let some_string = Some("hello");
let absent_number: Option<i32> = None;

// Cannot add Option<T> and T directly
let x: i32 = 5;
let y: Option<i32> = Some(10);
// let sum = x + y;  // ❌ Error! Different types
let sum = x + y.unwrap_or(0);  // Use unwrap with default`;

const codePatternMatching = `// Match - powerful control flow
enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}

// Match with values
enum UsState {
    Alabama,
    Alaska,
    // ...
}

enum Coin2 {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn value_in_cents2(coin: Coin2) -> u8 {
    match coin {
        Coin2::Penny => 1,
        Coin2::Nickel => 5,
        Coin2::Dime => 10,
        Coin2::Quarter(state) => {
            println!("State quarter from {:?}!", state);
            25
        }
    }
}

// Match with Option<T>
fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        None => None,
        Some(i) => Some(i + 1),
    }
}

// Catch-all patterns
let dice_roll = 9;
match dice_roll {
    3 => add_fancy_hat(),
    7 => remove_fancy_hat(),
    other => move_player(other),  // catch-all
    // _ => reroll(),  // catch-all ignoring value
}

// If let (simpler matching)
let config_max = Some(3u8);
match config_max {
    Some(max) => println!("Maximum is {}", max),
    _ => (),
}
// Same as:
if let Some(max) = config_max {
    println!("Maximum is {}", max);
}`;

const codeErrorHandling = `// Result<T, E> enum
enum Result<T, E> {
    Ok(T),
    Err(E),
}

// Opening a file that might fail
use std::fs::File;
use std::io::ErrorKind;

fn main() {
    let greeting_file_result = File::open("hello.txt");
    
    let greeting_file = match greeting_file_result {
        Ok(file) => file,
        Err(error) => match error.kind() {
            ErrorKind::NotFound => match File::create("hello.txt") {
                Ok(fc) => fc,
                Err(e) => panic!("Problem creating file: {:?}", e),
            },
            other_error => {
                panic!("Problem opening file: {:?}", other_error);
            }
        },
    };
}

// Unwrap and Expect (panic on error)
let file = File::open("hello.txt").unwrap();
let file = File::open("hello.txt").expect("Failed to open hello.txt");

// Propagating errors with ?
fn read_username_from_file() -> Result<String, io::Error> {
    let mut username_file = File::open("hello.txt")?;
    let mut username = String::new();
    username_file.read_to_string(&mut username)?;
    Ok(username)
}

// Even shorter with chaining
fn read_username() -> Result<String, io::Error> {
    let mut username = String::new();
    File::open("hello.txt")?.read_to_string(&mut username)?;
    Ok(username)
}

// One-liner
fn read_username_short() -> Result<String, io::Error> {
    fs::read_to_string("hello.txt")
}

// Panic! (unrecoverable errors)
fn main() {
    panic!("Something went wrong!");
}`;

const codeGenerics = `// Generic functions
fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];
    for item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}

let numbers = vec![34, 50, 25, 100, 65];
let result = largest(&numbers);
println!("The largest number is {}", result);

let chars = vec!['y', 'm', 'a', 'q'];
let result = largest(&chars);
println!("The largest char is {}", result);

// Generic structs
struct Point<T> {
    x: T,
    y: T,
}

let integer_point = Point { x: 5, y: 10 };
let float_point = Point { x: 1.0, y: 4.0 };

// Multiple generic types
struct Pair<T, U> {
    first: T,
    second: U,
}

let pair = Pair { first: 5, second: "hello" };

// Generic enums
enum Result<T, E> {
    Ok(T),
    Err(E),
}

// Generic methods
impl<T> Point<T> {
    fn x(&self) -> &T {
        &self.x
    }
}

// Specific implementation for certain types
impl Point<f32> {
    fn distance_from_origin(&self) -> f32 {
        (self.x.powi(2) + self.y.powi(2)).sqrt()
    }
}`;

const codeTraits = `// Define a trait
trait Summary {
    fn summarize(&self) -> String;
    
    // Default implementation
    fn summarize_author(&self) -> String {
        String::from("(unknown author)")
    }
}

// Implement trait on a type
struct NewsArticle {
    headline: String,
    location: String,
    author: String,
    content: String,
}

impl Summary for NewsArticle {
    fn summarize(&self) -> String {
        format!("{}, by {} ({})", self.headline, self.author, self.location)
    }
}

struct Tweet {
    username: String,
    content: String,
    reply: bool,
    retweet: bool,
}

impl Summary for Tweet {
    fn summarize(&self) -> String {
        format!("{}: {}", self.username, self.content)
    }
}

// Traits as parameters
pub fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}

// Trait bound syntax (same as above)
pub fn notify<T: Summary>(item: &T) {
    println!("Breaking news! {}", item.summarize());
}

// Multiple trait bounds
pub fn notify_multiple(item: &(impl Summary + Display)) {
    // ...
}

// Where clause (cleaner with many bounds)
fn some_function<T, U>(t: &T, u: &U) -> i32
where
    T: Display + Clone,
    U: Clone + Debug,
{
    // ...
}

// Returning types that implement traits
fn returns_summarizable() -> impl Summary {
    Tweet {
        username: String::from("horse_ebooks"),
        content: String::from("of course, as you probably already know, people"),
        reply: false,
        retweet: false,
    }
}`;

const codeLifetimes = `// Lifetimes prevent dangling references
// Every reference has a lifetime (usually inferred)

// Explicit lifetime annotation
fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() {
        x
    } else {
        y
    }
}

let string1 = String::from("abcd");
let string2 = "xyz";
let result = longest(string1.as_str(), string2);
println!("The longest string is {}", result);

// Lifetime in structs
struct ImportantExcerpt<'a> {
    part: &'a str,
}

let novel = String::from("Call me Ishmael...");
let first_sentence = novel.split('.').next().expect("Could not find a '.'");
let excerpt = ImportantExcerpt {
    part: first_sentence,
};

// Lifetime Elision Rules (what Rust infers automatically)
// 1. Each parameter gets its own lifetime
// 2. If there's one input lifetime, output gets that lifetime
// 3. If there's &self or &mut self, output gets self's lifetime

// Valid function (lifetimes elided)
fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    &s[..]
}

// Static lifetime (lives for entire program)
let s: &'static str = "I live forever!";`;

const codeConcurrency = `// Spawning threads
use std::thread;
use std::time::Duration;

let handle = thread::spawn(|| {
    for i in 1..10 {
        println!("Spawned thread: {}", i);
        thread::sleep(Duration::from_millis(1));
    }
});

for i in 1..5 {
    println!("Main thread: {}", i);
    thread::sleep(Duration::from_millis(1));
}

handle.join().unwrap();  // Wait for thread to finish

// Moving data into threads
let v = vec![1, 2, 3];
let handle = thread::spawn(move || {
    println!("Here's a vector: {:?}", v);
});
handle.join().unwrap();

// Message passing with channels
use std::sync::mpsc;
use std::thread;

let (tx, rx) = mpsc::channel();

thread::spawn(move || {
    let val = String::from("hello");
    tx.send(val).unwrap();
    // println!("{}", val);  // ❌ val moved!
});

let received = rx.recv().unwrap();
println!("Got: {}", received);

// Multiple producers
let (tx, rx) = mpsc::channel();
let tx1 = tx.clone();

thread::spawn(move || {
    tx1.send(String::from("from thread 1")).unwrap();
});

thread::spawn(move || {
    tx.send(String::from("from thread 2")).unwrap();
});

for received in rx {
    println!("{}", received);
}

// Shared state with Mutex
use std::sync::{Arc, Mutex};

let counter = Arc::new(Mutex::new(0));
let mut handles = vec![];

for _ in 0..10 {
    let counter = Arc::clone(&counter);
    let handle = thread::spawn(move || {
        let mut num = counter.lock().unwrap();
        *num += 1;
    });
    handles.push(handle);
}

for handle in handles {
    handle.join().unwrap();
}
println!("Result: {}", *counter.lock().unwrap());`;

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
const RustIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Rust Introduction");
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
          title="Rust Tutorial"
          icon={<Shield className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#CE412B]"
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
              <span>Rust</span>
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
                Rust HOME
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
                Rust Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Learn Rust — the language that gives you C++ performance with
                memory safety guaranteed! 🦀
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Welcome to Rust!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Rust is different. It has a learning curve, but once it
                    clicks, you'll write some of the safest and fastest code
                    possible. This guide explains every concept in simple words
                    with practical examples. No systems programming experience
                    required!
                  </p>
                </div>
              </div>

              {/* ── What is Rust ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Rust? 🤔</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">Rust</strong> is a{" "}
                    <strong className="text-gray-900">
                      systems programming language
                    </strong>{" "}
                    that runs blazingly fast, prevents segfaults, and guarantees
                    thread safety. It was created by Graydon Hoare at Mozilla
                    and first released in 2015.
                  </p>
                  <p>
                    Rust solves the problems of C++ (memory bugs, data races)
                    without sacrificing performance. It introduces{" "}
                    <strong className="text-gray-900">ownership</strong>,{" "}
                    <strong className="text-gray-900">borrowing</strong>, and{" "}
                    <strong className="text-gray-900">lifetimes</strong> — a
                    revolutionary approach to memory management with no garbage
                    collector!
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏗️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    Imagine Rust is like a building with an amazing safety system.
                    You can still build anything (skyscrapers, bridges, houses),
                    but the building inspector (compiler) checks every nail and
                    bolt. If something is unsafe, it won't let you build until
                    you fix it. The result? Buildings that never collapse!
                  </p>
                </div>
              </section>

              {/* ── Why Rust ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Choose Rust? ⭐</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                  {[
                    { 
                      title: "Memory Safety", 
                      desc: "No null pointers, no dangling references, no data races — guaranteed at compile time!", 
                      icon: "🛡️" 
                    },
                    { 
                      title: "Zero-cost Abstractions", 
                      desc: "High-level code compiles to machine code as fast as hand-written C. No runtime overhead.", 
                      icon: "⚡" 
                    },
                    { 
                      title: "Fearless Concurrency", 
                      desc: "The compiler prevents data races. If it compiles, it's thread-safe!", 
                      icon: "🔄" 
                    },
                    { 
                      title: "Great Tooling", 
                      desc: "Cargo (build system), rustfmt (formatter), clippy (linter), and amazing docs.", 
                      icon: "🛠️" 
                    },
                    { 
                      title: "No Garbage Collector", 
                      desc: "Memory is managed automatically at compile time. No GC pauses!", 
                      icon: "🗑️" 
                    },
                    { 
                      title: "Community & Ecosystem", 
                      desc: "Most loved language on Stack Overflow for 7+ years. Growing library ecosystem.", 
                      icon: "❤️" 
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

              {/* ── What is Rust used for ────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Rust Used For? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🖥️", title: "Systems Programming", desc: "Operating systems, file systems, game engines.", border: "border-blue-400" },
                    { emoji: "🌐", title: "Web Development", desc: "WebAssembly, backend APIs (Rocket, Actix).", border: "border-green-500" },
                    { emoji: "🔧", title: "CLI Tools", desc: "Fast, cross-platform command-line applications.", border: "border-yellow-400" },
                    { emoji: "🎮", title: "Game Development", desc: "Game engines and game logic (Bevy, Amethyst).", border: "border-red-400" },
                    { emoji: "🤖", title: "Embedded Systems", desc: "Microcontrollers, IoT devices, robotics.", border: "border-purple-400" },
                    { emoji: "☁️", title: "Cloud Infrastructure", desc: "Firecracker, Deno, and other high-performance tools.", border: "border-orange-400" },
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

              {/* ── Variables & Mutability ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables — Immutable by Default 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  In Rust, variables are <strong className="text-gray-900">immutable by default</strong>.
                  This prevents accidental changes. Use <code className="bg-gray-200 px-2 py-1 rounded text-sm">mut</code>{" "}
                  to make them mutable.
                </p>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "let", meaning: "Declares an immutable variable." },
                    { keyword: "mut", meaning: "Makes a variable mutable." },
                    { keyword: "const", meaning: "Declares a constant (always immutable, must have type)." },
                    { keyword: "::", meaning: "Path separator (e.g., String::from)." },
                  ]}
                />

                <TipBox emoji="💡" title="Shadowing vs Mutability" color="blue">
                  Shadowing (<code className="bg-gray-200 px-1 rounded">let x = x + 1</code>) creates a new variable
                  and can change the type. Mutability (<code className="bg-gray-200 px-1 rounded">mut x</code>) modifies
                  the same variable but can't change type.
                </TipBox>
              </section>

              {/* ── Data Types ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Data Types — Explicit and Safe 🔢</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Rust is statically typed but can infer types. When multiple
                  types are possible, you must add a type annotation.
                </p>

                <CodeBlock id="datatypes" code={codeDataTypes} label="Data Types Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-xs sm:text-sm min-w-[340px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Type", "Size", "Range", "Example"].map((h) => (
                          <th key={h} className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["i8", "1 byte", "-128 to 127", "let x: i8 = 42"],
                        ["u8", "1 byte", "0 to 255", "let y: u8 = 200"],
                        ["i32", "4 bytes", "-2B to 2B", "let z: i32 = 1_000_000"],
                        ["i64", "8 bytes", "Huge range", "let w: i64 = 9_223_372_036"],
                        ["f32", "4 bytes", "~6 decimal digits", "let pi: f32 = 3.14"],
                        ["f64", "8 bytes", "~15 decimal digits", "let e: f64 = 2.71828"],
                        ["bool", "1 byte", "true/false", "let flag = true"],
                        ["char", "4 bytes", "Unicode", "let c = '🦀'"],
                      ].map(([type, size, range_, ex]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono font-bold" style={{ color: ACCENT }}>{type}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700">{size}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 text-gray-700 text-xs">{range_}</td>
                          <td className="px-3 sm:px-4 py-2 sm:py-3 font-mono text-xs text-gray-600">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Ownership ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Ownership — Rust's Superpower 🦸</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Ownership is Rust's most unique feature. It enables memory
                  safety <strong className="text-gray-900">without a garbage collector</strong>.
                  Every value has a single owner, and when the owner goes out
                  of scope, the value is dropped.
                </p>

                <CodeBlock id="ownership" code={codeOwnership} label="Ownership Example" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
                  {[
                    { rule: "Each value has an owner", emoji: "👤", color: "border-blue-400" },
                    { rule: "Only one owner at a time", emoji: "🎯", color: "border-green-400" },
                    { rule: "Value dropped when owner goes out of scope", emoji: "🗑️", color: "border-red-400" },
                  ].map(({ rule, emoji, color }) => (
                    <div
                      key={rule}
                      className={`p-3 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <p className="text-sm text-gray-700 m-0">
                        <span className="mr-2">{emoji}</span>
                        {rule}
                      </p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="⚠️" title="Move vs Copy" color="yellow">
                  Types that implement the <code className="bg-gray-200 px-1 rounded">Copy</code> trait
                  (like integers) are copied on assignment. Most types (like String) are moved.
                  You can't use a variable after it's moved!
                </TipBox>
              </section>

              {/* ── Borrowing & References ───────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Borrowing — References Without Ownership 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Instead of moving ownership, you can <strong className="text-gray-900">borrow</strong> a value
                  using references (<code className="bg-gray-200 px-2 py-1 rounded text-sm">&amp;</code>).
                  References allow you to use data without taking ownership.
                </p>

                <CodeBlock id="borrowing" code={codeBorrowing} label="Borrowing Example" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  <div className="p-4 rounded-lg border-l-4 border-green-400 bg-green-50">
                    <p className="font-bold text-gray-900 mb-1">✓ Multiple immutable references</p>
                    <p className="text-xs text-gray-600 m-0">You can have many &amp;T references simultaneously</p>
                  </div>
                  <div className="p-4 rounded-lg border-l-4 border-red-400 bg-red-50">
                    <p className="font-bold text-gray-900 mb-1">✗ No mixing</p>
                    <p className="text-xs text-gray-600 m-0">Cannot have &amp;T and &amp;mut T at the same time</p>
                  </div>
                  <div className="p-4 rounded-lg border-l-4 border-yellow-400 bg-yellow-50">
                    <p className="font-bold text-gray-900 mb-1">✓ One mutable reference</p>
                    <p className="text-xs text-gray-600 m-0">Only one &amp;mut T reference at a time</p>
                  </div>
                  <div className="p-4 rounded-lg border-l-4 border-blue-400 bg-blue-50">
                    <p className="font-bold text-gray-900 mb-1">✓ No dangling references</p>
                    <p className="text-xs text-gray-600 m-0">Compiler guarantees references are always valid</p>
                  </div>
                </div>
              </section>

              {/* ── Slices ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Slices — Views Into Collections ✂️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Slices let you reference a contiguous sequence of elements in
                  a collection without taking ownership. They're a kind of
                  reference, so they follow borrowing rules.
                </p>

                <CodeBlock id="slices" code={codeSlices} label="Slices Example" {...cbp} />
              </section>

              {/* ── Structs ──────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Structs — Custom Data Types 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Structs let you group related data together. They're like
                  classes but without inheritance. Methods are defined in{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">impl</code> blocks.
                </p>

                <CodeBlock id="structs" code={codeStructs} label="Structs Example" {...cbp} />
              </section>

              {/* ── Enums ────────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Enums — Types with Variants 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Enums allow you to define a type by enumerating its possible
                  variants. Unlike C enums, Rust enums can hold data!
                </p>

                <CodeBlock id="enums" code={codeEnums} label="Enums Example" {...cbp} />

                <TipBox emoji="🦀" title="The Option enum" color="green">
                  Rust has no <code className="bg-gray-200 px-1 rounded">null</code>! Instead, use{" "}
                  <code className="bg-gray-200 px-1 rounded">Option&lt;T&gt;</code>. It forces you to handle
                  the "no value" case, eliminating null pointer exceptions forever!
                </TipBox>
              </section>

              {/* ── Pattern Matching ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Pattern Matching — Exhaustive Checking 🎯</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">match</code> is Rust's
                  powerful control flow operator. It checks all possible cases
                  and must be <strong className="text-gray-900">exhaustive</strong> — no missing cases!
                </p>

                <CodeBlock id="patternmatching" code={codePatternMatching} label="Pattern Matching Example" {...cbp} />
              </section>

              {/* ── Error Handling ───────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Error Handling — Result and ? Operator ⚠️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Rust has no exceptions. Recoverable errors use{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">Result&lt;T, E&gt;</code>.
                  Unrecoverable errors use <code className="bg-gray-200 px-2 py-1 rounded text-sm">panic!</code>.
                </p>

                <CodeBlock id="errors" code={codeErrorHandling} label="Error Handling Example" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "Result<T, E>", meaning: "Type for operations that can fail." },
                    { keyword: "Ok(T)", meaning: "Success variant containing value T." },
                    { keyword: "Err(E)", meaning: "Failure variant containing error E." },
                    { keyword: "?", meaning: "Propagates error or returns value (shorthand for match)." },
                    { keyword: "unwrap()", meaning: "Returns value or panics (use sparingly!)." },
                    { keyword: "expect()", meaning: "Like unwrap but with custom error message." },
                  ]}
                />
              </section>

              {/* ── Generics ─────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Generics — Write Code for Many Types 🔧</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Generics allow you to write functions and types that work with
                  multiple concrete types while maintaining type safety.
                </p>

                <CodeBlock id="generics" code={codeGenerics} label="Generics Example" {...cbp} />
              </section>

              {/* ── Traits ───────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Traits — Shared Behavior 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Traits define shared behavior. They're similar to interfaces
                  in other languages but more powerful. Traits enable Rust's
                  generics system.
                </p>

                <CodeBlock id="traits" code={codeTraits} label="Traits Example" {...cbp} />
              </section>

              {/* ── Lifetimes ────────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Lifetimes — Keeping References Valid ⏱️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Lifetimes ensure that references are always valid. Usually,
                  Rust infers them, but sometimes you need to annotate them
                  explicitly.
                </p>

                <CodeBlock id="lifetimes" code={codeLifetimes} label="Lifetimes Example" {...cbp} />

                <TipBox emoji="💡" title="Lifetime Elision" color="blue">
                  In most cases, you don't need to write lifetimes! Rust has
                  rules (elision) that infer lifetimes automatically. You'll
                  mostly need them for structs containing references.
                </TipBox>
              </section>

              {/* ── Concurrency ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Concurrency — Fearless Parallelism 🔄</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Rust's ownership system prevents data races at compile time.
                  You can write concurrent code that's guaranteed to be safe!
                </p>

                <CodeBlock id="concurrency" code={codeConcurrency} label="Concurrency Example" {...cbp} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                  {[
                    { concept: "thread::spawn", desc: "Creates a new OS thread.", color: "border-blue-400" },
                    { concept: "move closures", desc: "Transfer ownership to threads.", color: "border-green-400" },
                    { concept: "channels (mpsc)", desc: "Message passing between threads.", color: "border-yellow-400" },
                    { concept: "Mutex<T>", desc: "Mutual exclusion for shared data.", color: "border-red-400" },
                    { concept: "Arc<T>", desc: "Atomic reference counting (thread-safe Rc).", color: "border-purple-400" },
                    { concept: "Send + Sync", desc: "Marker traits for thread safety.", color: "border-orange-400" },
                  ].map(({ concept, desc, color }) => (
                    <div
                      key={concept}
                      className={`p-3 rounded-lg border-l-4 ${color} bg-gray-50`}
                    >
                      <p className="font-bold text-gray-900 text-sm mb-0.5">{concept}</p>
                      <p className="text-xs text-gray-600 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Companies Using Rust ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Who Uses Rust? 🏢</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 my-6">
                  {[
                    { name: "Mozilla", logo: "🦊", desc: "Firefox's CSS engine (Servo)" },
                    { name: "Dropbox", logo: "💙", desc: "File storage backend" },
                    { name: "Cloudflare", logo: "🟠", desc: "Edge computing (Cloudflare Workers)" },
                    { name: "AWS", logo: "🟡", desc: "Firecracker microVM, Bottlerocket OS" },
                    { name: "Google", logo: "🔵", desc: "Android (part of Bluetooth stack)" },
                    { name: "Microsoft", logo: "🟢", desc: "Windows kernel components" },
                    { name: "Discord", logo: "🟣", desc: "Read States service (scaled 10x faster)" },
                    { name: "Facebook", logo: "🔵", desc: "Source control system (Mononoke)" },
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

              {/* ── Rust vs Other Languages ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Rust vs Other Languages ⚖️</SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300">
                  <table className="w-full text-xs sm:text-sm min-w-[500px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Feature</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Rust</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">C++</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Go</th>
                        <th className="text-left px-3 sm:px-4 py-3 font-bold text-gray-900">Python</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Memory Safety", "✅ Guaranteed", "⚠️ Manual", "✅ GC", "✅ GC"],
                        ["Performance", "⚡ C++ level", "⚡ Very Fast", "🐢 Slower", "🐢 Slow"],
                        ["No GC Pauses", "✅ Yes", "✅ Yes", "❌ No", "❌ No"],
                        ["Concurrency", "✅ Fearless", "⚠️ Data races", "✅ Goroutines", "⚠️ GIL"],
                        ["Learning Curve", "🔴 Steep", "🔴 Steep", "🟢 Easy", "🟢 Easy"],
                        ["Binary Size", "✅ Small", "✅ Small", "✅ Small", "❌ Large"],
                        ["Null Pointer", "❌ No", "✅ Yes", "✅ Yes", "✅ Yes"],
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

              {/* ── Rust Tools ───────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Essential Rust Tools 🛠️</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { name: "rustup", tag: "Installer", desc: "Installs and manages Rust toolchains.", border: "border-blue-400" },
                    { name: "cargo", tag: "Build", desc: "Build system, package manager, and test runner.", border: "border-green-400" },
                    { name: "rustfmt", tag: "Tool", desc: "Automatic code formatter (cargo fmt).", border: "border-yellow-400" },
                    { name: "clippy", tag: "Linter", desc: "500+ lints to catch common mistakes (cargo clippy).", border: "border-purple-400" },
                    { name: "rust-analyzer", tag: "LSP", desc: "Language server for IDE support.", border: "border-red-400" },
                    { name: "docs.rs", tag: "Docs", desc: "Automatically generated documentation for crates.", border: "border-indigo-400" },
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

                <TipBox emoji="🦀" title="Getting Started" color="green">
                  Install Rust with <code className="bg-gray-200 px-1 rounded">curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh</code>
                  Then run <code className="bg-gray-200 px-1 rounded">cargo new my_project</code> and <code className="bg-gray-200 px-1 rounded">cd my_project</code>!
                </TipBox>
              </section>

              {/* ── Rust Cheatsheet ──────────────────────────────────────────── */}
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
                        ["Variable", "let name = value", "let x = 5"],
                        ["Mutable", "let mut name = value", "let mut y = 10"],
                        ["Constant", "const NAME: type = value", "const MAX: u32 = 100"],
                        ["Function", "fn name() -> Type { }", "fn add(a: i32, b: i32) -> i32"],
                        ["Reference", "&value", "&x"],
                        ["Mutable ref", "&mut value", "&mut y"],
                        ["Match", "match value { pattern => code }", "match x { 1 => \"one\", _ => \"other\" }"],
                        ["If let", "if let pattern = value { }", "if let Some(x) = opt { }"],
                        ["Result", "Ok(T) / Err(E)", "Ok(42)"],
                        ["Option", "Some(T) / None", "Some(\"hello\")"],
                        ["Vector", "vec![...]", "vec![1, 2, 3]"],
                        ["HashMap", "HashMap::new()", "let mut map = HashMap::new()"],
                        ["Thread", "thread::spawn(|| { })", "thread::spawn(move || { })"],
                        ["Channel", "mpsc::channel()", "let (tx, rx) = mpsc::channel()"],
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
                      "Rust has won 'most loved language' on Stack Overflow surveys for 7+ consecutive years!",
                      "The Rust compiler is written in Rust (self-hosting) — a feat called 'bootstrapping'.",
                      "Rust's logo features a crab because 'crab' and 'cargo' both start with C (and it's cute!).",
                      "Firefox's CSS engine (Servo) is written in Rust and is significantly faster than the old C++ engine.",
                      "Rust can compile to WebAssembly, letting you run high-performance code in web browsers.",
                      "The 'crab emoji' (🦀) is unofficial Rust mascot, used everywhere in the community.",
                      "Rust's borrow checker was so innovative that it won a PLDI 'Most Influential Paper' award.",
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
                  Rust HOME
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
                      Practice in Rust Playground
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write and run Rust code in your browser — no installation
                    needed. Perfect for experimenting with Rust's unique features!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open Rust Playground
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Rust Book & Resources
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Read "The Rust Programming Language" (free online) — the
                    official guide to mastering Rust from basics to advanced.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Read The Rust Book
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

export default RustIntroPage;