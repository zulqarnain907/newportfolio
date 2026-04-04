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
  Code,

  Terminal,
} from "lucide-react";
import Sidebar, { type SidebarSection } from "../../../../components/section/SideBarSection";

// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#68217A"; // C# Purple
// const ACCENT_LIGHT = "#9B4F96";

// ─── Sidebar Sections ─────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "C# Tutorial",
    items: [
      "C# HOME",
      "C# Introduction",
      "C# Getting Started",
      "C# Syntax",
      "C# Output",
      "C# Comments",
      "C# Variables",
      "C# Data Types",
      "C# Type Casting",
      "C# User Input",
      "C# Operators",
      "C# Math",
      "C# Strings",
      "C# Booleans",
      "C# If...Else",
      "C# Switch",
      "C# While Loop",
      "C# For Loop",
      "C# Break/Continue",
      "C# Arrays",
      "C# Methods",
      "C# Method Parameters",
      "C# Method Overloading",
      "C# Scope",
      "C# Recursion",
    ],
  },
  {
    title: "C# OOP",
    items: [
      "C# Classes/Objects",
      "C# Class Members",
      "C# Constructors",
      "C# Access Modifiers",
      "C# Properties",
      "C# Inheritance",
      "C# Polymorphism",
      "C# Abstraction",
      "C# Interfaces",
      "C# Enums",
      "C# Files",
      "C# Exceptions",
    ],
  },
  {
    title: "C# Advanced",
    items: [
      "C# Generics",
      "C# Delegates",
      "C# Events",
      "C# Lambdas",
      "C# LINQ",
      "C# Async/Await",
      "C# Collections",
      "C# Nullable Types",
    ],
  },
  {
    title: "C# References",
    items: [
      "C# Keywords",
      "C# Operators Reference",
      "C# Data Types Reference",
      ".NET Framework",
      "C# Examples",
      "C# Quiz",
      "C# Exercises",
      "C# Certificate",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeHelloWorld = `using System;

namespace HelloWorldApp 
{
    class Program 
    {
        static void Main(string[] args) 
        {
            Console.WriteLine("Hello, World!");
        }
    }
}`;

const codeVariables = `using System;

class Program 
{
    static void Main() 
    {
        // Integer variable
        int age = 25;
        
        // Floating point variables
        float price = 19.99f;
        double pi = 3.14159;
        decimal amount = 99.99m;
        
        // Character and string
        char grade = 'A';
        string name = "Alice Johnson";
        
        // Boolean
        bool isStudent = true;
        
        // Output
        Console.WriteLine($"Name: {name}");
        Console.WriteLine($"Age: {age}");
        Console.WriteLine($"Price: \${price}");
        Console.WriteLine($"Grade: {grade}");
        Console.WriteLine($"Is student: {isStudent}");
    }
}`;

const codeDataTypes = `using System;

class Program 
{
    static void Main() 
    {
        // Value types
        int myInt = 42;                    // 32-bit integer
        long myLong = 1000000000L;         // 64-bit integer
        float myFloat = 3.14f;             // 32-bit float
        double myDouble = 3.14159;         // 64-bit double
        decimal myDecimal = 19.99m;        // 128-bit decimal (for money)
        char myChar = 'A';                 // 16-bit Unicode character
        bool myBool = true;                // Boolean true/false
        
        // Reference types
        string myString = "Hello C#";      // String (immutable)
        object myObject = 42;               // Base type of all types
        
        // Type information
        Console.WriteLine($"int size: {sizeof(int)} bytes");
        Console.WriteLine($"long size: {sizeof(long)} bytes");
        Console.WriteLine($"float size: {sizeof(float)} bytes");
        Console.WriteLine($"double size: {sizeof(double)} bytes");
        Console.WriteLine($"decimal size: {sizeof(decimal)} bytes");
        Console.WriteLine($"char size: {sizeof(char)} bytes");
        Console.WriteLine($"bool size: {sizeof(bool)} bytes");
    }
}`;

const codeIfElse = `using System;

class Program 
{
    static void Main() 
    {
        int age = 18;
        
        if (age >= 18) 
        {
            Console.WriteLine("You are eligible to vote!");
        } 
        else 
        {
            Console.WriteLine("Sorry, you are too young to vote.");
        }
        
        // Multiple conditions
        int score = 85;
        
        if (score >= 90) 
        {
            Console.WriteLine("Grade: A");
        } 
        else if (score >= 80) 
        {
            Console.WriteLine("Grade: B");
        } 
        else if (score >= 70) 
        {
            Console.WriteLine("Grade: C");
        } 
        else 
        {
            Console.WriteLine("Grade: F");
        }
        
        // Ternary operator
        string result = (age >= 18) ? "Adult" : "Minor";
        Console.WriteLine($"Status: {result}");
    }
}`;

const codeSwitch = `using System;

class Program 
{
    static void Main() 
    {
        int day = 3;
        string dayName;
        
        // Traditional switch
        switch (day) 
        {
            case 1:
                dayName = "Monday";
                break;
            case 2:
                dayName = "Tuesday";
                break;
            case 3:
                dayName = "Wednesday";
                break;
            case 4:
                dayName = "Thursday";
                break;
            case 5:
                dayName = "Friday";
                break;
            default:
                dayName = "Weekend";
                break;
        }
        Console.WriteLine($"Day: {dayName}");
        
        // Switch expression (C# 8.0+)
        string weather = day switch
        {
            1 or 2 or 3 or 4 or 5 => "Work day",
            6 or 7 => "Relax!",
            _ => "Unknown"
        };
        Console.WriteLine($"Weather: {weather}");
    }
}`;

const codeLoops = `using System;

class Program 
{
    static void Main() 
    {
        // For loop
        Console.WriteLine("For loop:");
        for (int i = 0; i < 5; i++) 
        {
            Console.WriteLine($"i = {i}");
        }
        
        // While loop
        Console.WriteLine("\\nWhile loop:");
        int j = 0;
        while (j < 5) 
        {
            Console.WriteLine($"j = {j}");
            j++;
        }
        
        // Do-while loop (executes at least once)
        Console.WriteLine("\\nDo-while loop:");
        int k = 0;
        do 
        {
            Console.WriteLine($"k = {k}");
            k++;
        } while (k < 5);
        
        // Foreach loop (for collections)
        Console.WriteLine("\\nForeach loop:");
        string[] fruits = { "Apple", "Banana", "Orange" };
        foreach (string fruit in fruits) 
        {
            Console.WriteLine($"Fruit: {fruit}");
        }
    }
}`;

const codeArrays = `using System;

class Program 
{
    static void Main() 
    {
        // Array declaration and initialization
        int[] numbers = new int[5] { 10, 20, 30, 40, 50 };
        
        // Implicitly typed array
        var names = new[] { "Alice", "Bob", "Charlie" };
        
        // Access array elements
        Console.WriteLine($"First element: {numbers[0]}");
        Console.WriteLine($"Third element: {numbers[2]}");
        
        // Loop through array
        Console.Write("All numbers: ");
        foreach (int num in numbers) 
        {
            Console.Write($"{num} ");
        }
        Console.WriteLine();
        
        // Modify array element
        numbers[2] = 99;
        Console.WriteLine($"Modified third element: {numbers[2]}");
        
        // Array methods
        Console.WriteLine($"Array length: {numbers.Length}");
        Array.Sort(numbers);
        Console.WriteLine($"Sorted first element: {numbers[0]}");
        
        // 2D array
        int[,] matrix = new int[2, 3] 
        {
            { 1, 2, 3 },
            { 4, 5, 6 }
        };
        
        Console.WriteLine("\\n2D Array:");
        for (int i = 0; i < matrix.GetLength(0); i++) 
        {
            for (int j = 0; j < matrix.GetLength(1); j++) 
            {
                Console.Write($"{matrix[i, j]} ");
            }
            Console.WriteLine();
        }
        
        // Jagged array (array of arrays)
        int[][] jagged = new int[3][];
        jagged[0] = new int[] { 1, 2 };
        jagged[1] = new int[] { 3, 4, 5 };
        jagged[2] = new int[] { 6, 7, 8, 9 };
    }
}`;

const codeStrings = `using System;

class Program 
{
    static void Main() 
    {
        string greeting = "Hello";
        string name = "Alice";
        
        // String concatenation
        string message = greeting + ", " + name + "!";
        Console.WriteLine(message);
        
        // String interpolation (C# 6.0+)
        string interpolated = $"{greeting}, {name}!";
        Console.WriteLine(interpolated);
        
        // String length
        Console.WriteLine($"Length: {greeting.Length}");
        
        // String methods
        string text = "  Hello World  ";
        Console.WriteLine($"Original: '{text}'");
        Console.WriteLine($"Trim: '{text.Trim()}'");
        Console.WriteLine($"Upper: '{text.ToUpper()}'");
        Console.WriteLine($"Lower: '{text.ToLower()}'");
        Console.WriteLine($"Contains 'World': {text.Contains("World")}");
        Console.WriteLine($"Replace: {text.Replace("World", "C#")}");
        
        // Substring
        string sentence = "The quick brown fox";
        string sub = sentence.Substring(4, 5);
        Console.WriteLine($"Substring: '{sub}'");
        
        // Split
        string csv = "apple,banana,orange";
        string[] fruits = csv.Split(',');
        Console.WriteLine($"Split: {string.Join(", ", fruits)}");
        
        // StringBuilder (for efficient string manipulation)
        System.Text.StringBuilder sb = new System.Text.StringBuilder();
        sb.Append("Hello");
        sb.Append(" ");
        sb.Append("World");
        Console.WriteLine($"StringBuilder: {sb.ToString()}");
    }
}`;

const codeMethods = `using System;

class Program 
{
    static void Main() 
    {
        // Call methods
        int sum = Add(5, 3);
        Console.WriteLine($"5 + 3 = {sum}");
        
        GreetUser("Alice");
        
        double area = CalculateArea(5, 10);
        Console.WriteLine($"Rectangle area: {area}");
        
        // Named arguments
        PrintInfo(age: 25, name: "Bob");
        
        // Optional parameters
        PrintMessage();
        PrintMessage("Custom message");
        
        // Method with return value
        int factorial = Factorial(5);
        Console.WriteLine($"Factorial of 5: {factorial}");
    }
    
    // Basic method
    static int Add(int a, int b) 
    {
        return a + b;
    }
    
    // Void method
    static void GreetUser(string name) 
    {
        Console.WriteLine($"Hello, {name}!");
    }
    
    // Method with multiple parameters
    static double CalculateArea(double width, double height) 
    {
        return width * height;
    }
    
    // Named and optional parameters
    static void PrintInfo(string name, int age) 
    {
        Console.WriteLine($"Name: {name}, Age: {age}");
    }
    
    // Optional parameter
    static void PrintMessage(string message = "Default message") 
    {
        Console.WriteLine(message);
    }
    
    // Recursive method
    static int Factorial(int n) 
    {
        if (n <= 1) return 1;
        return n * Factorial(n - 1);
    }
}`;

const codeClasses = `using System;

// Class definition
public class Student 
{
    // Fields (private by convention)
    private string name;
    private int age;
    private double gpa;
    
    // Constructor
    public Student(string name, int age, double gpa) 
    {
        this.name = name;
        this.age = age;
        this.gpa = gpa;
    }
    
    // Properties (auto-implemented)
    public int StudentId { get; set; }
    public string Major { get; set; }
    
    // Read-only property
    public string Name => name;
    
    // Method
    public void DisplayInfo() 
    {
        Console.WriteLine($"Name: {name}, Age: {age}, GPA: {gpa:F2}");
    }
    
    // Method with return value
    public bool IsHonors() 
    {
        return gpa >= 3.5;
    }
}

class Program 
{
    static void Main() 
    {
        // Create object using constructor
        Student student1 = new Student("Alice Johnson", 20, 3.8);
        student1.StudentId = 12345;
        student1.Major = "Computer Science";
        
        // Object initializer syntax
        Student student2 = new Student("Bob Smith", 19, 3.5)
        {
            StudentId = 12346,
            Major = "Mathematics"
        };
        
        student1.DisplayInfo();
        Console.WriteLine($"Honors student: {student1.IsHonors()}");
        Console.WriteLine($"Student ID: {student1.StudentId}");
        Console.WriteLine($"Major: {student1.Major}");
        
        student2.DisplayInfo();
    }
}`;

const codeInheritance = `using System;

// Base class
public class Animal 
{
    public string Name { get; set; }
    
    public Animal(string name) 
    {
        Name = name;
    }
    
    public virtual void MakeSound() 
    {
        Console.WriteLine($"{Name} makes a sound");
    }
    
    public void Eat() 
    {
        Console.WriteLine($"{Name} is eating");
    }
}

// Derived class
public class Dog : Animal 
{
    public string Breed { get; set; }
    
    public Dog(string name, string breed) : base(name) 
    {
        Breed = breed;
    }
    
    // Override base method
    public override void MakeSound() 
    {
        Console.WriteLine($"{Name} barks: Woof! Woof!");
    }
    
    // Dog-specific method
    public void Fetch() 
    {
        Console.WriteLine($"{Name} is fetching the ball");
    }
}

// Another derived class
public class Cat : Animal 
{
    public Cat(string name) : base(name) { }
    
    public override void MakeSound() 
    {
        Console.WriteLine($"{Name} meows: Meow! Meow!");
    }
}

class Program 
{
    static void Main() 
    {
        Dog dog = new Dog("Buddy", "Golden Retriever");
        Cat cat = new Cat("Whiskers");
        
        dog.MakeSound();  // Overridden method
        dog.Eat();         // Inherited method
        dog.Fetch();       // Dog-specific method
        Console.WriteLine($"Breed: {dog.Breed}");
        
        cat.MakeSound();
        cat.Eat();
        
        // Polymorphism
        Animal[] animals = { dog, cat };
        Console.WriteLine("\\nPolymorphism:");
        foreach (Animal animal in animals) 
        {
            animal.MakeSound();  // Calls appropriate derived method
        }
    }
}`;

const codeInterfaces = `using System;

// Interface definition
public interface IShape 
{
    double GetArea();
    double GetPerimeter();
}

public interface IColor 
{
    string Color { get; set; }
    void DisplayColor();
}

// Class implementing multiple interfaces
public class Rectangle : IShape, IColor 
{
    public double Width { get; set; }
    public double Height { get; set; }
    public string Color { get; set; }
    
    public Rectangle(double width, double height, string color) 
    {
        Width = width;
        Height = height;
        Color = color;
    }
    
    public double GetArea() 
    {
        return Width * Height;
    }
    
    public double GetPerimeter() 
    {
        return 2 * (Width + Height);
    }
    
    public void DisplayColor() 
    {
        Console.WriteLine($"Color: {Color}");
    }
}

public class Circle : IShape 
{
    public double Radius { get; set; }
    
    public Circle(double radius) 
    {
        Radius = radius;
    }
    
    public double GetArea() 
    {
        return Math.PI * Radius * Radius;
    }
    
    public double GetPerimeter() 
    {
        return 2 * Math.PI * Radius;
    }
}

class Program 
{
    static void Main() 
    {
        Rectangle rect = new Rectangle(5, 10, "Blue");
        Circle circle = new Circle(7);
        
        Console.WriteLine($"Rectangle Area: {rect.GetArea()}");
        Console.WriteLine($"Rectangle Perimeter: {rect.GetPerimeter()}");
        rect.DisplayColor();
        
        Console.WriteLine($"\\nCircle Area: {circle.GetArea():F2}");
        Console.WriteLine($"Circle Perimeter: {circle.GetPerimeter():F2}");
        
        // Interface polymorphism
        IShape[] shapes = { rect, circle };
        foreach (IShape shape in shapes) 
        {
            Console.WriteLine($"Area: {shape.GetArea():F2}");
        }
    }
}`;

const codeExceptionHandling = `using System;

class Program 
{
    static void Main() 
    {
        try 
        {
            Console.Write("Enter a number: ");
            int num = int.Parse(Console.ReadLine());
            
            int result = 100 / num;
            Console.WriteLine($"100 / {num} = {result}");
            
            // Demonstrate custom exception
            if (num < 0)
                throw new ArgumentException("Number cannot be negative!");
        }
        catch (DivideByZeroException ex) 
        {
            Console.WriteLine($"Error: Cannot divide by zero!");
            Console.WriteLine($"Details: {ex.Message}");
        }
        catch (FormatException ex) 
        {
            Console.WriteLine($"Error: Invalid number format!");
            Console.WriteLine($"Details: {ex.Message}");
        }
        catch (ArgumentException ex) 
        {
            Console.WriteLine($"Error: {ex.Message}");
        }
        catch (Exception ex) 
        {
            Console.WriteLine($"Unexpected error: {ex.Message}");
        }
        finally 
        {
            Console.WriteLine("This always executes (cleanup code)");
        }
        
        // Using statement (auto-dispose)
        using (System.IO.StreamReader reader = new System.IO.StreamReader("file.txt")) 
        {
            string content = reader.ReadToEnd();
            Console.WriteLine(content);
        } // Automatically calls Dispose()
    }
}`;

const codeLINQ = `using System;
using System.Collections.Generic;
using System.Linq;

class Program 
{
    static void Main() 
    {
        // Data source
        int[] numbers = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };
        
        // LINQ Query syntax
        var evenNumbers = from n in numbers
                          where n % 2 == 0
                          orderby n descending
                          select n;
        
        Console.WriteLine("Even numbers (descending):");
        foreach (var num in evenNumbers) 
        {
            Console.Write($"{num} ");
        }
        Console.WriteLine();
        
        // LINQ Method syntax
        var squares = numbers.Where(n => n % 2 == 0)
                             .Select(n => n * n);
        
        Console.WriteLine("\\nSquares of even numbers:");
        foreach (var sq in squares) 
        {
            Console.Write($"{sq} ");
        }
        Console.WriteLine();
        
        // List of objects
        var students = new List<Student>
        {
            new Student { Name = "Alice", Age = 20, Grade = 85 },
            new Student { Name = "Bob", Age = 22, Grade = 92 },
            new Student { Name = "Charlie", Age = 19, Grade = 78 },
            new Student { Name = "Diana", Age = 21, Grade = 95 }
        };
        
        // Complex query
        var topStudents = students.Where(s => s.Grade >= 90)
                                   .OrderByDescending(s => s.Grade)
                                   .Select(s => new { s.Name, s.Grade });
        
        Console.WriteLine("\\nTop students:");
        foreach (var student in topStudents) 
        {
            Console.WriteLine($"{student.Name}: {student.Grade}");
        }
        
        // Aggregate functions
        var avgGrade = students.Average(s => s.Grade);
        var maxGrade = students.Max(s => s.Grade);
        var minGrade = students.Min(s => s.Grade);
        var sumGrades = students.Sum(s => s.Grade);
        
        Console.WriteLine($"\\nAverage Grade: {avgGrade:F2}");
        Console.WriteLine($"Max Grade: {maxGrade}");
        Console.WriteLine($"Min Grade: {minGrade}");
        Console.WriteLine($"Sum of Grades: {sumGrades}");
    }
}

class Student 
{
    public string Name { get; set; }
    public int Age { get; set; }
    public int Grade { get; set; }
}`;

const codeAsyncAwait = `using System;
using System.Threading.Tasks;
using System.Net.Http;

class Program 
{
    static async Task Main(string[] args) 
    {
        Console.WriteLine("Starting async operations...");
        
        // Call async method
        string result = await FetchDataAsync();
        Console.WriteLine($"Result: {result}");
        
        // Run multiple async operations
        await RunMultipleTasks();
        
        Console.WriteLine("All operations completed!");
    }
    
    static async Task<string> FetchDataAsync() 
    {
        await Task.Delay(2000); // Simulate network delay
        return "Data fetched successfully!";
    }
    
    static async Task RunMultipleTasks() 
    {
        // Start multiple tasks
        Task task1 = DownloadFileAsync("file1.txt");
        Task task2 = DownloadFileAsync("file2.txt");
        Task task3 = DownloadFileAsync("file3.txt");
        
        // Wait for all tasks to complete
        await Task.WhenAll(task1, task2, task3);
        
        Console.WriteLine("All files downloaded!");
    }
    
    static async Task DownloadFileAsync(string filename) 
    {
        Console.WriteLine($"Downloading {filename}...");
        await Task.Delay(1000); // Simulate download
        Console.WriteLine($"Downloaded {filename}");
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
        🔍 What this code means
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
const CSharpIntroPage = () => {
  const [activeItem, setActiveItem] = useState("C# Introduction");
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
          title="C# Tutorial"
          icon={<Code className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#68217A]"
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
              <span>C#</span>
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
                C# HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                style={{ backgroundColor: ACCENT }}
              >
                Getting Started
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 text-gray-900">
                C# Introduction
              </h1>
              <p className="text-base sm:text-lg text-gray-500 mb-6">
                Modern, object-oriented, and type-safe — C# is the language of choice for Windows, web, and game development!
              </p>

              {/* Beginner banner */}
              <div className="flex items-start gap-3 bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <span className="text-xl sm:text-2xl shrink-0">🎯</span>
                <div>
                  <p className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                    Beginner-friendly page!
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    C# (pronounced "C-sharp") is a modern, powerful language that's great for beginners! It combines the power of C++ with the simplicity of Java. Whether you want to build games in Unity, web apps with ASP.NET, or mobile apps with Xamarin, C# has you covered!
                  </p>
                </div>
              </div>

              {/* ── What is C# ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is C#? 🎵</SectionHeading>

                <div className="space-y-4 text-sm sm:text-base text-gray-700 leading-relaxed">
                  <p>
                    <strong className="text-gray-900">C#</strong> (pronounced "C Sharp") is a modern, object-oriented programming language developed by Microsoft as part of its .NET initiative. It was created by Anders Hejlsberg and released in 2000.
                  </p>
                  <p>
                    The name "C#" comes from the musical notation where a sharp symbol (♯) indicates a note that's one semitone higher. This symbolizes that C# is an evolution of C/C++ — building on their strengths while adding modern features.
                  </p>
                </div>

                {/* Analogy card */}
                <div className="mt-6 p-4 sm:p-5 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50">
                  <p className="font-bold text-gray-900 mb-2 flex items-center gap-2 text-sm sm:text-base">
                    <span>🏗️</span> Real-world analogy
                  </p>
                  <p className="text-xs sm:text-sm text-gray-700 m-0">
                    If programming languages were vehicles: C is a manual transmission race car (fast but complex), Java is a reliable sedan (solid but sometimes verbose), and C# is a luxury SUV with all the modern features — powerful, comfortable, and packed with convenience features!
                  </p>
                </div>
              </section>

              {/* ── Why Learn C# ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Why Learn C#? 🎯</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    { emoji: "🎮", title: "Game Development", desc: "Unity (the world's most popular game engine) uses C# — build games for PC, consoles, and mobile!", border: "border-blue-400" },
                    { emoji: "🌐", title: "Web Development", desc: "ASP.NET Core lets you build fast, scalable web applications and APIs.", border: "border-green-500" },
                    { emoji: "📱", title: "Mobile Apps", desc: "Xamarin and .NET MAUI allow you to build cross-platform mobile apps with C#.", border: "border-yellow-400" },
                    { emoji: "💼", title: "Enterprise Apps", desc: "Widely used in corporate environments for business applications.", border: "border-red-400" },
                    { emoji: "🖥️", title: "Desktop Apps", desc: "Windows Forms, WPF, and WinUI for powerful desktop applications.", border: "border-purple-400" },
                    { emoji: "☁️", title: "Cloud Services", desc: "Azure functions and cloud-native development with C#.", border: "border-orange-400" },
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

              {/* ── C# Features ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Key Features of C# ✨</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { feature: "Object-Oriented", desc: "Supports classes, inheritance, polymorphism, and encapsulation" },
                    { feature: "Type-Safe", desc: "Prevents type errors with strong type checking" },
                    { feature: "Garbage Collection", desc: "Automatic memory management" },
                    { feature: "Language Integrated Query (LINQ)", desc: "Query data directly in C# syntax" },
                    { feature: "Async/Await", desc: "Simplifies asynchronous programming" },
                    { feature: "Properties & Events", desc: "Clean syntax for data access and notifications" },
                    { feature: "Delegates & Lambdas", desc: "Functional programming features" },
                    { feature: "Exception Handling", desc: "Robust error handling with try/catch/finally" },
                  ].map(({ feature, desc }) => (
                    <div key={feature} className="bg-gray-50 p-3 rounded-lg border-l-4 border-purple-400">
                      <p className="font-bold text-gray-900 text-sm">{feature}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="🔒" title="Type Safety" color="blue">
                  C# is a strongly-typed language. Once you declare a variable as an integer, you can't accidentally assign a string to it — catching errors before they crash your program!
                </TipBox>
              </section>

              {/* ── C# vs Other Languages ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>C# vs Other Languages 🆚</SectionHeading>
                
                <div className="overflow-x-auto rounded-lg border border-gray-200 mb-6">
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Language</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Paradigm</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Best For</th>
                        <th className="text-left px-4 py-3 font-bold text-gray-900">Platform</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["C#", "OOP + Functional", "Games, Web, Desktop", ".NET / Cross-platform"],
                        ["Java", "OOP", "Enterprise, Android", "JVM / Cross-platform"],
                        ["C++", "Multi-paradigm", "Systems, Gaming", "Native"],
                        ["Python", "Interpreted", "Data Science, AI", "Cross-platform"],
                        ["JavaScript", "Event-driven", "Web Development", "Everywhere"],
                      ].map(([lang, paradigm, bestFor, platform]) => (
                        <tr key={lang} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-bold" style={{ color: lang === "C#" ? ACCENT : "inherit" }}>
                            {lang}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{paradigm}</td>
                          <td className="px-4 py-3 text-gray-600">{bestFor}</td>
                          <td className="px-4 py-3 text-gray-600">{platform}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Hello World ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Your First C# Program — Hello World! 👋</SectionHeading>
                
                <CodeBlock id="helloWorld" code={codeHelloWorld} label="Hello World Program" {...cbp} />

                <ExplainTable
                  rows={[
                    { keyword: "using System;", meaning: "Import the System namespace (contains Console class)" },
                    { keyword: "namespace HelloWorldApp", meaning: "Organizes code into logical containers" },
                    { keyword: "class Program", meaning: "Container for data and methods (everything in C# is in a class)" },
                    { keyword: "static void Main()", meaning: "Entry point of the program — where execution begins" },
                    { keyword: "Console.WriteLine()", meaning: "Prints text to the console with a newline" },
                  ]}
                />

                <TipBox emoji="💡" title="C# 9.0 Top-level statements" color="green">
                  Modern C# (9.0+) allows you to write simpler code: <code className="bg-gray-200 px-1 rounded">Console.WriteLine("Hello World!");</code> — no need for the class and Main boilerplate!
                </TipBox>
              </section>

              {/* ── Variables ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Variables — Storing Data 📦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C# is strongly-typed, meaning every variable must be declared with a specific data type.
                </p>

                <CodeBlock id="variables" code={codeVariables} label="Variables Example" {...cbp} />

                <TipBox emoji="💰" title="Use decimal for money!" color="yellow">
                  For financial calculations, always use <code className="bg-gray-200 px-1 rounded">decimal</code> instead of <code className="bg-gray-200 px-1 rounded">float</code> or <code className="bg-gray-200 px-1 rounded">double</code> — it avoids rounding errors!
                </TipBox>
              </section>

              {/* ── Data Types ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Data Types in C# 📊</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C# has two main categories of data types: <strong>Value Types</strong> (stored on stack) and <strong>Reference Types</strong> (stored on heap).
                </p>

                <CodeBlock id="dataTypes" code={codeDataTypes} label="Data Types Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    📏 Common C# Data Types
                  </div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-2">Type</th>
                        <th className="text-left px-4 py-2">Size</th>
                        <th className="text-left px-4 py-2">Range</th>
                        <th className="text-left px-4 py-2">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["int", "4 bytes", "-2B to 2B", "int x = 42;"],
                        ["long", "8 bytes", "-9.2×10¹⁸ to 9.2×10¹⁸", "long y = 100L;"],
                        ["float", "4 bytes", "±1.5×10⁻⁴⁵ to ±3.4×10³⁸", "float z = 3.14f;"],
                        ["double", "8 bytes", "±5.0×10⁻³²⁴ to ±1.7×10³⁰⁸", "double w = 3.14;"],
                        ["decimal", "16 bytes", "±1.0×10⁻²⁸ to ±7.9×10²⁸", "decimal m = 19.99m;"],
                        ["char", "2 bytes", "Unicode characters", "char c = 'A';"],
                        ["bool", "1 byte", "true/false", "bool flag = true;"],
                        ["string", "Variable", "Sequence of characters", "string s = \"Hello\";"],
                      ].map(([type, size, range, ex]) => (
                        <tr key={type} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{type}</td>
                          <td className="px-4 py-2 text-gray-700">{size}</td>
                          <td className="px-4 py-2 text-gray-600 text-xs">{range}</td>
                          <td className="px-4 py-2 font-mono text-xs text-gray-500">{ex}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Control Flow ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Control Flow — Making Decisions 🔀</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Control flow statements let your program make decisions based on conditions.
                </p>

                <CodeBlock id="ifElse" code={codeIfElse} label="If-Else Statements" {...cbp} />
                <CodeBlock id="switch" code={codeSwitch} label="Switch Statement" {...cbp} />
                <CodeBlock id="loops" code={codeLoops} label="Loops in C#" {...cbp} />

                <TipBox emoji="🔄" title="Foreach is your friend" color="blue">
                  Use <code className="bg-gray-200 px-1 rounded">foreach</code> when iterating through collections — it's cleaner and prevents index errors!
                </TipBox>
              </section>

              {/* ── Arrays ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Arrays — Storing Multiple Values 📚</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Arrays let you store multiple values of the same type. C# supports single-dimensional, multi-dimensional, and jagged arrays.
                </p>

                <CodeBlock id="arrays" code={codeArrays} label="Arrays Example" {...cbp} />
              </section>

              {/* ── Strings ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Strings — Working with Text 📝</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C# strings are immutable (can't be changed after creation) and support powerful manipulation methods.
                </p>

                <CodeBlock id="strings" code={codeStrings} label="Strings Example" {...cbp} />

                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <div className="bg-gray-800 text-white px-4 py-2 text-sm font-bold">
                    📝 Common String Methods
                  </div>
                  <table className="w-full text-xs sm:text-sm">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        <th className="text-left px-4 py-2">Method</th>
                        <th className="text-left px-4 py-2">Purpose</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Length", "Returns the number of characters"],
                        ["ToUpper()/ToLower()", "Converts to upper/lower case"],
                        ["Trim()", "Removes leading/trailing whitespace"],
                        ["Substring()", "Extracts a portion of the string"],
                        ["Replace()", "Replaces occurrences of a character/string"],
                        ["Split()", "Splits string into an array"],
                        ["Contains()", "Checks if substring exists"],
                        ["StartsWith()/EndsWith()", "Checks the beginning/ending"],
                      ].map(([method, purpose]) => (
                        <tr key={method} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{method}</td>
                          <td className="px-4 py-2 text-gray-700">{purpose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Methods/Functions ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Methods — Reusable Code 🏗️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Methods (functions) help you organize code into reusable blocks. They can have parameters, return values, and support features like overloading and optional parameters.
                </p>

                <CodeBlock id="methods" code={codeMethods} label="Methods Example" {...cbp} />
              </section>

              {/* ── Object-Oriented Programming ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Object-Oriented Programming — Classes & Objects 🏛️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C# is a true object-oriented language. Classes are blueprints for creating objects that contain both data (fields/properties) and behavior (methods).
                </p>

                <CodeBlock id="classes" code={codeClasses} label="Classes Example" {...cbp} />

                <TipBox emoji="🏗️" title="Properties vs Fields" color="blue">
                  Use <strong>properties</strong> instead of public fields! Properties give you control over how data is accessed and modified, and they support data binding in UI frameworks.
                </TipBox>
              </section>

              {/* ── Inheritance ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Inheritance — Code Reuse 👨‍👦</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Inheritance allows a class to inherit fields and methods from another class. This promotes code reuse and establishes hierarchical relationships.
                </p>

                <CodeBlock id="inheritance" code={codeInheritance} label="Inheritance Example" {...cbp} />
              </section>

              {/* ── Interfaces ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Interfaces — Defining Contracts 📋</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Interfaces define a contract that classes must follow. They're great for polymorphism and loose coupling.
                </p>

                <CodeBlock id="interfaces" code={codeInterfaces} label="Interfaces Example" {...cbp} />
              </section>

              {/* ── Exception Handling ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Exception Handling — Graceful Error Management ⚠️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Exception handling lets you gracefully manage runtime errors using try, catch, finally blocks.
                </p>

                <CodeBlock id="exceptions" code={codeExceptionHandling} label="Exception Handling Example" {...cbp} />
              </section>

              {/* ── LINQ ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>LINQ — Language Integrated Query 🔍</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  LINQ (Language Integrated Query) is one of C#'s most powerful features — it allows you to query collections using SQL-like syntax directly in C#!
                </p>

                <CodeBlock id="linq" code={codeLINQ} label="LINQ Example" {...cbp} />

                <TipBox emoji="⚡" title="LINQ is magical" color="green">
                  LINQ works with any data source — arrays, lists, databases (Entity Framework), XML, and even JSON!
                </TipBox>
              </section>

              {/* ── Async/Await ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Async/Await — Asynchronous Programming ⏱️</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  Async/await makes asynchronous programming as easy as writing synchronous code — without blocking threads!
                </p>

                <CodeBlock id="asyncAwait" code={codeAsyncAwait} label="Async/Await Example" {...cbp} />

                <TipBox emoji="🚀" title="Async best practice" color="blue">
                  Name async methods with an "Async" suffix (e.g., <code className="bg-gray-200 px-1 rounded">GetDataAsync</code>) and avoid <code className="bg-gray-200 px-1 rounded">.Result</code> or <code className="bg-gray-200 px-1 rounded">.Wait()</code> — use <code className="bg-gray-200 px-1 rounded">await</code> instead!
                </TipBox>
              </section>

              {/* ── .NET Ecosystem ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>The .NET Ecosystem 🌐</SectionHeading>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                  C# runs on the .NET platform. Here's what you need to know:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: ".NET Framework", desc: "Original Windows-only framework (legacy)" },
                    { name: ".NET Core", desc: "Cross-platform, modern, open-source" },
                    { name: ".NET 5+", desc: "Unified platform — the future of .NET" },
                  ].map(({ name, desc }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg border-l-4 border-purple-400">
                      <p className="font-bold text-gray-900 text-sm">{name}</p>
                      <p className="text-xs text-gray-600">{desc}</p>
                    </div>
                  ))}
                </div>

                <TipBox emoji="🎯" title="Start with .NET 8" color="green">
                  For new projects, use the latest LTS (Long Term Support) version — currently .NET 8! It's cross-platform, fast, and has all the modern features.
                </TipBox>
              </section>

              {/* ── Popular C# Applications ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Popular Apps Built with C# 🏆</SectionHeading>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  {[
                    { name: "Unity Games", emoji: "🎮" },
                    { name: "Stack Overflow", emoji: "📚" },
                    { name: "Microsoft Visual Studio", emoji: "💻" },
                    { name: "Windows OS", emoji: "🪟" },
                    { name: "GitHub Desktop", emoji: "🐙" },
                    { name: "Paint.NET", emoji: "🎨" },
                    { name: "Banshee", emoji: "🎵" },
                    { name: "OpenRA", emoji: "🎯" },
                  ].map(({ name, emoji }) => (
                    <div key={name} className="bg-gray-50 p-3 rounded-lg">
                      <div className="text-2xl mb-1">{emoji}</div>
                      <p className="text-xs font-semibold text-gray-700">{name}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── C# Cheatsheet ─────────────────────────────────────────────── */}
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
                        ["Print", "Console.WriteLine()", 'Console.WriteLine("Hello");'],
                        ["Variable", "type name = value;", "int age = 25;"],
                        ["If statement", "if (condition) {}", "if (age >= 18) {}"],
                        ["For loop", "for (init; cond; inc)", "for (int i=0; i<5; i++)"],
                        ["Foreach", "foreach (var item in collection)", "foreach (string s in names)"],
                        ["Method", "returnType Name(params)", "int Add(int a, int b) {}"],
                        ["Class", "class Name {}", "class Student {}"],
                        ["Array", "type[] name = new type[size];", "int[] nums = new int[5];"],
                        ["List", "List<type> name = new List<type>();", "var list = new List<int>();"],
                        ["Exception", "try {} catch {}", "try { } catch (Exception ex) { }"],
                        ["LINQ", "from item in collection", "from n in numbers where n > 5 select n"],
                        ["Async", "async Task Method()", "async Task<string> GetDataAsync()"],
                      ].map(([concept, syntax, ex]) => (
                        <tr key={concept} className="bg-white hover:bg-gray-50">
                          <td className="px-3 sm:px-4 py-2 font-bold text-gray-900 text-xs">{concept}</td>
                          <td className="px-3 sm:px-4 py-2 font-mono text-xs" style={{ color: ACCENT }}>{syntax}</td>
                          <td className="px-3 sm:px-4 py-2 font-mono text-xs text-gray-500">{ex}</td>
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
                  style={{ backgroundColor: "#f3e5f5", borderColor: ACCENT }}
                >
                  <h3 className="text-base sm:text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle className="w-5 h-5 mr-2" style={{ color: ACCENT }} />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "C# was originally called 'Cool' (C-style Object Oriented Language)!",
                      "Anders Hejlsberg, the creator of C#, also created Turbo Pascal and was a lead architect of Delphi.",
                      "The '#' symbol in C# is actually four plus signs (++++), indicating it's an increment of C++.",
                      "C# is an ECMA and ISO standard, meaning anyone can implement a C# compiler (and they have — Mono, .NET Core, etc.)!",
                      "The Unity game engine uses C# — over 50% of all mobile games are made with Unity!",
                      "C# consistently ranks as one of the most loved programming languages in Stack Overflow surveys.",
                      "Microsoft uses C# internally to build Visual Studio, which is itself written in C# — that's called 'dogfooding'!",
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
                  C# HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                  style={{ backgroundColor: ACCENT }}
                >
                  Getting Started
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Terminal className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      Try C# Online Editor
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Write, compile, and run C# code in your browser — no installation needed. Perfect for learning!
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-80 text-xs sm:text-sm"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Open C# Editor
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-5 sm:p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-lg flex items-center justify-center mr-3 sm:mr-4 shrink-0">
                      <Book className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-base sm:text-lg text-gray-900">
                      C# Interview Preparation
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700 mb-4">
                    Prepare for your next technical interview with common C# questions and detailed explanations.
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

export default CSharpIntroPage;