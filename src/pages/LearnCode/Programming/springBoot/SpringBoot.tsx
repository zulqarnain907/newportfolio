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
  Leaf,
} from "lucide-react";
import type { SidebarSection } from "../../../../components/section/SideBarSection";
import Sidebar from "../../../../components/section/SideBarSection";


// ─── Accent colour ────────────────────────────────────────────────────────────
const ACCENT = "#6db33f"; // Spring green

// ─── Sidebar Data ─────────────────────────────────────────────────────────────
const sidebarSections: SidebarSection[] = [
  {
    title: "Spring Boot Tutorial",
    items: [
      "Spring Boot HOME",
      "Spring Boot Introduction",
      "Spring Boot Get Started",
      "Spring Boot Project Structure",
      "Spring Boot Auto Configuration",
      "Spring Boot application.properties",
      "Spring Boot application.yaml",
      "Spring Boot Profiles",
      "Spring Boot Actuator",
      "Spring Boot DevTools",
      "Spring Boot Logging",
    ],
  },
  {
    title: "Spring Web MVC",
    items: [
      "Spring MVC Intro",
      "REST Controllers",
      "Request Mapping",
      "Path Variables",
      "Request Parameters",
      "Request Body",
      "Response Entity",
      "Exception Handling",
      "Validation",
      "CORS Configuration",
    ],
  },
  {
    title: "Spring Data JPA",
    items: [
      "Spring Data JPA Intro",
      "Entity & Repository",
      "CRUD Repository",
      "JPA Repository",
      "Custom Queries",
      "JPQL & Native Queries",
      "Relationships",
      "Pagination & Sorting",
      "Transactions",
    ],
  },
  {
    title: "Spring Security",
    items: [
      "Security Intro",
      "Basic Authentication",
      "JWT Authentication",
      "OAuth2 / OpenID",
      "Method Security",
      "CSRF Protection",
      "Password Encoding",
    ],
  },
  {
    title: "Spring Boot Testing",
    items: [
      "Testing Overview",
      "@SpringBootTest",
      "MockMvc",
      "Testcontainers",
      "Unit Testing Services",
      "Repository Tests",
    ],
  },
  {
    title: "Spring Boot Advanced",
    items: [
      "Dependency Injection",
      "Bean Lifecycle",
      "Component Scanning",
      "Scheduling Tasks",
      "Async Methods",
      "Caching",
      "Spring Events",
      "Custom Starters",
    ],
  },
  {
    title: "Spring Boot Deployment",
    items: [
      "Build with Maven",
      "Build with Gradle",
      "Deploy as JAR",
      "Deploy as WAR",
      "Docker & Spring Boot",
      "Deploy to AWS",
      "Deploy to Azure",
      "Deploy to Heroku",
    ],
  },
];

// ─── Code Snippets ────────────────────────────────────────────────────────────

const codeMavenDep = `<!-- pom.xml -->
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.2.5</version>
</parent>

<dependencies>
  <!-- Web (REST APIs) -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-web</artifactId>
  </dependency>

  <!-- JPA + Database -->
  <dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
  </dependency>
</dependencies>`;

const codeMainClass = `// src/main/java/com/example/demo/DemoApplication.java

package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication   // enables auto-config, component scan & more
public class DemoApplication {

  public static void main(String[] args) {
    SpringApplication.run(DemoApplication.class, args);
  }
}`;

const codeRestController = `// src/main/java/com/example/demo/UserController.java

package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

  private final UserService userService;

  // Constructor injection (recommended over @Autowired)
  public UserController(UserService userService) {
    this.userService = userService;
  }

  @GetMapping
  public List<User> getAllUsers() {
    return userService.findAll();
  }

  @GetMapping("/{id}")
  public User getUserById(@PathVariable Long id) {
    return userService.findById(id);
  }

  @PostMapping
  public User createUser(@RequestBody User user) {
    return userService.save(user);
  }

  @DeleteMapping("/{id}")
  public void deleteUser(@PathVariable Long id) {
    userService.delete(id);
  }
}`;

const codeEntity = `// src/main/java/com/example/demo/User.java

package com.example.demo;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false)
  private String name;

  @Column(unique = true, nullable = false)
  private String email;

  // Getters & setters omitted for brevity
}`;

const codeProperties = `# src/main/resources/application.properties

# Server port (default is 8080)
server.port=8080

# DataSource
spring.datasource.url=jdbc:postgresql://localhost:5432/mydb
spring.datasource.username=postgres
spring.datasource.password=secret

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true`;

// ─── Sub-components ───────────────────────────────────────────────────────────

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
      {/* Header */}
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

      {/* Code body */}
      <div
        className="bg-white p-6 overflow-x-auto"
        style={{ borderLeft: `4px solid ${ACCENT}` }}
      >
        <pre className="text-sm m-0">
          <code className="text-gray-900 font-mono whitespace-pre">{code}</code>
        </pre>
      </div>

      {/* Footer */}
      {showTryIt && (
        <div className="bg-[#E7E9EB] px-4 py-3 border-t border-gray-300">
          <Button
            size="sm"
            className="w-full sm:w-auto font-mono text-white border-0 hover:opacity-90"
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

// ─── Page ─────────────────────────────────────────────────────────────────────

const SpringBootIntroPage = () => {
  const [activeItem, setActiveItem] = useState("Spring Boot Introduction");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const codeBlockProps = { copiedId, onCopy: handleCopy };

  return (
    <div className="mt-24">
      <div className="mt-12 flex relative">
        {/* Mobile Backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 top-16 bg-black bg-opacity-50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <Sidebar
          sections={sidebarSections}
          loading={false}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeItem={activeItem}
          onItemClick={(item) => setActiveItem(item)}
          title="Spring Boot Tutorial"
          icon={<Leaf className="w-5 h-5" style={{ color: ACCENT }} />}
          accentBgClass="bg-[#6db33f]"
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
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-6">
              <Home className="w-4 h-4 shrink-0" />
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span>Spring Boot</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
              <span className="text-gray-900 font-medium">Introduction</span>
            </div>

            {/* Prev / Next */}
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Spring Boot HOME
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="font-mono text-white border-0 hover:opacity-90"
                style={{ backgroundColor: ACCENT }}
              >
                Next Topic
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* ── Article ───────────────────────────────────────────────────── */}
            <article className="prose prose-neutral max-w-none">
              <h1 className="text-4xl font-bold mb-4 text-gray-900">
                Spring Boot Introduction
              </h1>

              <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                <p className="text-sm m-0 text-gray-800">
                  <strong>💡 Note:</strong> This page gives an overview of
                  Spring Boot. In-depth topics like Security, Data JPA, and
                  Testing are covered in later chapters.
                </p>
              </div>

              {/* ── What is Spring Boot ─────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>What is Spring Boot?</SectionHeading>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Spring Boot is an{" "}
                    <strong className="text-gray-900">
                      opinionated, production-ready framework
                    </strong>{" "}
                    built on top of the Spring Framework that makes it easy to
                    create stand-alone, production-grade Spring-based
                    applications.
                  </p>
                  <p>
                    It eliminates the need for boilerplate XML configuration by
                    providing{" "}
                    <strong className="text-gray-900">
                      auto-configuration
                    </strong>{" "}
                    — Spring Boot inspects your classpath and automatically
                    wires up the beans your application needs.
                  </p>
                  <p>
                    Spring Boot ships with an{" "}
                    <strong className="text-gray-900">
                      embedded web server
                    </strong>{" "}
                    (Tomcat, Jetty, or Undertow), so you can run your
                    application as a plain Java JAR file —{" "}
                    <em>no separate server installation required</em>.
                  </p>
                </div>
              </section>

              {/* ── Spring Boot vs Spring Framework ────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Spring Boot vs Spring Framework
                </SectionHeading>
                <div className="overflow-x-auto rounded-lg border border-gray-300 mb-6">
                  <table className="w-full text-sm min-w-[480px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Feature", "Spring Framework", "Spring Boot"].map(
                          (h) => (
                            <th
                              key={h}
                              className="text-left px-4 py-3 font-bold text-gray-900"
                            >
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["Configuration", "Manual XML / Java config", "Auto-configuration"],
                        ["Server setup", "External server required", "Embedded Tomcat/Jetty"],
                        ["Dependency mgmt", "Manual version management", "Starter POMs handle versions"],
                        ["Startup time", "Slower (more setup)", "Faster out of the box"],
                        ["Production features", "Must add manually", "Actuator built-in"],
                        ["Learning curve", "Steeper", "Much gentler"],
                      ].map(([feature, spring, boot]) => (
                        <tr key={feature} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-medium text-gray-900">
                            {feature}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{spring}</td>
                          <td
                            className="px-4 py-3 font-semibold"
                            style={{ color: "#3d7a1f" }}
                          >
                            {boot}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── Key Features ────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Key Features</SectionHeading>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 my-6">
                  {[
                    {
                      emoji: "⚡",
                      title: "Auto Configuration",
                      desc: "Automatically configures Spring and third-party libraries based on your classpath.",
                      border: "border-yellow-400",
                    },
                    {
                      emoji: "📦",
                      title: "Starter POMs",
                      desc: "Curated dependency descriptors that bring in everything you need for a feature.",
                      border: "border-blue-400",
                    },
                    {
                      emoji: "🚀",
                      title: "Embedded Server",
                      desc: "Ships with Tomcat/Jetty so your app runs as a self-contained JAR.",
                      border: "border-green-500",
                    },
                    {
                      emoji: "📊",
                      title: "Actuator",
                      desc: "Production-ready endpoints for health checks, metrics, and monitoring.",
                      border: "border-purple-400",
                    },
                    {
                      emoji: "🔁",
                      title: "DevTools",
                      desc: "Automatic restart and live reload for a faster development loop.",
                      border: "border-orange-400",
                    },
                    {
                      emoji: "🔒",
                      title: "Spring Security",
                      desc: "Easily add authentication, authorisation, and JWT support.",
                      border: "border-red-400",
                    },
                  ].map(({ emoji, title, desc, border }) => (
                    <div
                      key={title}
                      className={`bg-[#E7E9EB] p-5 rounded-lg border-l-4 ${border}`}
                    >
                      <div className="text-3xl mb-2">{emoji}</div>
                      <h3 className="font-bold text-base mb-1 text-gray-900">
                        {title}
                      </h3>
                      <p className="text-sm text-gray-700 m-0">{desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ── Maven Dependencies ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Maven Dependencies (pom.xml)</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The fastest way to scaffold a project is{" "}
                  <strong className="text-gray-900">
                    Spring Initializr
                  </strong>{" "}
                  (
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">
                    start.spring.io
                  </code>
                  ). It generates a{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm">
                    pom.xml
                  </code>{" "}
                  with the starters you select. A typical web + JPA setup looks
                  like this:
                </p>
                <CodeBlock
                  id="maven"
                  code={codeMavenDep}
                  label="pom.xml"
                  showTryIt={false}
                  {...codeBlockProps}
                />
              </section>

              {/* ── Main Application Class ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>The Main Application Class</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Every Spring Boot application starts from a single class
                  annotated with{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    @SpringBootApplication
                  </code>
                  . This annotation combines three annotations:{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">
                    @Configuration
                  </code>
                  ,{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">
                    @EnableAutoConfiguration
                  </code>
                  , and{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">
                    @ComponentScan
                  </code>
                  .
                </p>
                <CodeBlock
                  id="main"
                  code={codeMainClass}
                  label="DemoApplication.java"
                  {...codeBlockProps}
                />
                <div
                  className="border-l-4 p-4 rounded my-6"
                  style={{ backgroundColor: "#f0f9eb", borderColor: ACCENT }}
                >
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Tip:</strong> Run the app with{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      mvn spring-boot:run
                    </code>{" "}
                    or by executing the JAR:{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      java -jar target/demo-0.0.1-SNAPSHOT.jar
                    </code>
                    .
                  </p>
                </div>
              </section>

              {/* ── REST Controller ─────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Building a REST Controller</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Use{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    @RestController
                  </code>{" "}
                  to create a class that handles HTTP requests. Combine it with{" "}
                  <code className="bg-gray-200 px-1 rounded text-sm">
                    @RequestMapping
                  </code>{" "}
                  to define the base URL path:
                </p>
                <CodeBlock
                  id="controller"
                  code={codeRestController}
                  label="UserController.java"
                  {...codeBlockProps}
                />

                {/* HTTP method table */}
                <div className="overflow-x-auto rounded-lg border border-gray-300 mt-6">
                  <table className="w-full text-sm min-w-[400px]">
                    <thead className="bg-[#E7E9EB]">
                      <tr>
                        {["Annotation", "HTTP Method", "Typical Use"].map(
                          (h) => (
                            <th
                              key={h}
                              className="text-left px-4 py-3 font-bold text-gray-900"
                            >
                              {h}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        ["@GetMapping", "GET", "Read / fetch data"],
                        ["@PostMapping", "POST", "Create a new resource"],
                        ["@PutMapping", "PUT", "Replace a resource"],
                        ["@PatchMapping", "PATCH", "Partially update a resource"],
                        ["@DeleteMapping", "DELETE", "Remove a resource"],
                      ].map(([ann, method, use]) => (
                        <tr key={ann} className="bg-white hover:bg-gray-50">
                          <td className="px-4 py-3 font-mono text-sm font-semibold text-gray-900">
                            {ann}
                          </td>
                          <td
                            className="px-4 py-3 font-semibold"
                            style={{ color: ACCENT }}
                          >
                            {method}
                          </td>
                          <td className="px-4 py-3 text-gray-600">{use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* ── JPA Entity ──────────────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>JPA Entity &amp; Repository</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Annotate a POJO with{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    @Entity
                  </code>{" "}
                  to map it to a database table. Spring Data JPA generates all
                  SQL for you — no boilerplate DAO code needed:
                </p>
                <CodeBlock
                  id="entity"
                  code={codeEntity}
                  label="User.java"
                  {...codeBlockProps}
                />
                <div className="bg-[#ffffcc] border-l-4 border-[#ffeb3b] p-4 rounded my-6">
                  <p className="text-sm m-0 text-gray-800">
                    <strong>💡 Note:</strong> Create a{" "}
                    <code className="bg-gray-100 px-1 rounded">
                      UserRepository
                    </code>{" "}
                    interface that extends{" "}
                    <code className="bg-gray-100 px-1 rounded">
                      JpaRepository&lt;User, Long&gt;
                    </code>{" "}
                    — you instantly get{" "}
                    <code className="bg-gray-100 px-1 rounded">findAll()</code>,{" "}
                    <code className="bg-gray-100 px-1 rounded">
                      findById()
                    </code>
                    ,{" "}
                    <code className="bg-gray-100 px-1 rounded">save()</code>,
                    and{" "}
                    <code className="bg-gray-100 px-1 rounded">delete()</code>{" "}
                    for free.
                  </p>
                </div>
              </section>

              {/* ── application.properties ──────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>
                  Configuration: application.properties
                </SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All Spring Boot configuration lives in{" "}
                  <code className="bg-gray-200 px-2 py-1 rounded text-sm text-gray-900">
                    src/main/resources/application.properties
                  </code>{" "}
                  (or the YAML equivalent). Common settings:
                </p>
                <CodeBlock
                  id="props"
                  code={codeProperties}
                  label="application.properties"
                  showTryIt={false}
                  {...codeBlockProps}
                />
              </section>

              {/* ── Spring Boot Layers ──────────────────────────────────────── */}
              <section className="mb-8">
                <SectionHeading>Typical Application Layers</SectionHeading>
                <p className="text-gray-700 leading-relaxed mb-4">
                  A well-structured Spring Boot application is divided into
                  clear, testable layers:
                </p>
                <div className="space-y-3">
                  {[
                    {
                      layer: "Controller",
                      annotation: "@RestController",
                      role: "Handles HTTP requests, maps routes, delegates to the Service layer.",
                      color: "bg-blue-100 border-blue-400",
                    },
                    {
                      layer: "Service",
                      annotation: "@Service",
                      role: "Contains business logic. Orchestrates calls between controllers and repositories.",
                      color: "bg-yellow-50 border-yellow-400",
                    },
                    {
                      layer: "Repository",
                      annotation: "@Repository",
                      role: "Data access layer. Extends JpaRepository or CrudRepository.",
                      color: "bg-green-50 border-green-400",
                    },
                    {
                      layer: "Entity / Model",
                      annotation: "@Entity",
                      role: "Represents a database table row. Maps fields to columns.",
                      color: "bg-purple-50 border-purple-400",
                    },
                  ].map(({ layer, annotation, role, color }) => (
                    <div
                      key={layer}
                      className={`flex flex-col sm:flex-row sm:items-center gap-2 p-4 rounded-lg border-l-4 ${color}`}
                    >
                      <div className="flex items-center gap-3 min-w-[220px]">
                        <span className="font-bold text-gray-900 w-24 shrink-0">
                          {layer}
                        </span>
                        <code className="bg-white px-2 py-0.5 rounded text-xs border border-gray-200 text-gray-700">
                          {annotation}
                        </code>
                      </div>
                      <p className="text-sm text-gray-700 m-0">{role}</p>
                    </div>
                  ))}
                </div>

                {/* Layer flow diagram */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-white">
                  {["Client", "Controller", "Service", "Repository", "Database"].map(
                    (step, i, arr) => (
                      <div key={step} className="flex items-center gap-2">
                        <span
                          className="px-3 py-2 rounded-md text-xs"
                          style={{ backgroundColor: ACCENT }}
                        >
                          {step}
                        </span>
                        {i < arr.length - 1 && (
                          <ChevronRight className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                    )
                  )}
                </div>
              </section>

              {/* ── Did You Know ─────────────────────────────────────────────── */}
              <section className="mb-8">
                <div
                  className="border rounded-lg p-6"
                  style={{ backgroundColor: "#f0f9eb", borderColor: ACCENT }}
                >
                  <h3 className="text-lg font-bold mb-3 flex items-center text-gray-900">
                    <CheckCircle
                      className="w-5 h-5 mr-2"
                      style={{ color: ACCENT }}
                    />
                    Did You Know?
                  </h3>
                  <ul className="space-y-2 text-sm text-gray-700 list-none m-0 p-0">
                    {[
                      "Spring Boot was first released in April 2014 and is maintained by VMware (Broadcom).",
                      "Spring Boot 3.x requires Java 17+ and is built on Spring Framework 6.",
                      "Spring Initializr (start.spring.io) generates over 700,000 projects per week.",
                      "The embedded Tomcat in Spring Boot lets you deploy a complete web app as a single JAR file.",
                      "Spring Boot Actuator exposes /actuator/health and /actuator/metrics endpoints out of the box.",
                    ].map((fact) => (
                      <li key={fact} className="flex items-start">
                        <span
                          className="mr-2 font-bold shrink-0"
                          style={{ color: ACCENT }}
                        >
                          ✓
                        </span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* ── Bottom Navigation ────────────────────────────────────────── */}
              <div className="flex justify-between items-center pt-6 border-t border-gray-300">
                <Button
                  className="font-mono text-white border-0 hover:opacity-90"
                  style={{ backgroundColor: ACCENT }}
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Spring Boot HOME
                </Button>
                <Button
                  className="font-mono text-white border-0 hover:opacity-90"
                  style={{ backgroundColor: ACCENT }}
                >
                  Next Topic
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* ── CTA Cards ────────────────────────────────────────────────── */}
              <div className="mt-12 grid md:grid-cols-2 gap-6">
                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Play className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Test Yourself With Spring Sandbox
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Practice writing Spring Boot controllers, services, and JPA
                    repositories with live execution.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-90"
                    style={{ backgroundColor: ACCENT }}
                  >
                    Start Practice Sandbox
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>

                <div className="bg-[#FFF4A3] p-6 rounded-lg border border-[#ffeb3b] hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mr-4 shrink-0">
                      <Book className="w-6 h-6" style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      Spring Boot Interview Preparation
                    </h3>
                  </div>
                  <p className="text-sm text-gray-700 mb-4">
                    Prepare for your next Spring Boot interview with curated
                    questions and detailed explanations.
                  </p>
                  <Button
                    className="w-full font-mono text-white border-0 hover:opacity-90"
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

      {/* ── Scrollbar & font styles ─────────────────────────────────────────── */}
      <style>{`
        aside::-webkit-scrollbar { width: 6px; }
        aside::-webkit-scrollbar-track { background: transparent; }
        aside::-webkit-scrollbar-thumb { background: #6db33f; border-radius: 3px; }
        aside::-webkit-scrollbar-thumb:hover { background: #4a8a2a; }
        code { font-family: 'Consolas', 'Monaco', 'Courier New', monospace; }
        pre  { margin: 0; }
      `}</style>
    </div>
  );
};

export default SpringBootIntroPage;