import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: "JavaScript";
}

const examples: CodeExample[] = [
  {
    title: "Form Basics",
    description:
      "Understanding HTML forms and how to work with them in JavaScript.",
    language: "JavaScript",
    code: `// HTML Forms - Collecting user information

// HTML Example:
// <form id="contactForm">
//   <input type="text" id="name" name="name">
//   <input type="email" id="email" name="email">
//   <textarea id="message" name="message"></textarea>
//   <button type="submit">Submit</button>
// </form>

// Accessing Forms
const form = document.querySelector("#contactForm");

// Form properties
console.log(form.action); // Where form submits to
console.log(form.method); // "GET" or "POST"
console.log.form.enctype); // Encoding type

// Form elements (all input elements)
const inputs = form.elements;
console.log(inputs.name); // Input with name="name"
console.log(inputs.email); // Input with name="email"

// Get specific input
const nameInput = form.elements.name;
const emailInput = form.elements.email;

// Or by ID
const nameInput2 = document.getElementById("name");
const emailInput2 = document.querySelector("#email");

// Form submission
form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop page reload
  
  // Get form data
  const formData = new FormData(form);
  console.log(formData);
});
`,
  },
  {
    title: "Getting Form Values",
    description:
      "Learn different ways to retrieve values from form inputs.",
    language: "JavaScript",
    code: `// Getting Values from Form Inputs

// Method 1: Directly from elements
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");

// Get values
const name = nameInput.value;
const email = emailInput.value;
console.log(name, email);

// Method 2: Using FormData (recommended)
const form = document.querySelector("#myForm");
const formData = new FormData(form);

// Get values from FormData
const name2 = formData.get("name");
const email2 = formData.get("email");

// Get all values as object
const data = Object.fromEntries(formData);
console.log(data);
// { name: "Alice", email: "alice@example.com", message: "Hello" }

// Different input types:

// Text input
const textInput = document.querySelector("input[type='text']");
const textValue = textInput.value;

// Checkbox
const checkbox = document.querySelector("input[type='checkbox']");
const isChecked = checkbox.checked; // true/false

// Radio buttons
const selectedGender = document.querySelector("input[name='gender']:checked");
const genderValue = selectedGender ? selectedGender.value : null;

// Select dropdown
const select = document.querySelector("select");
const selectedOption = select.value;

// Textarea
const textarea = document.querySelector("textarea");
const message = textarea.value;

// File input
const fileInput = document.querySelector("input[type='file']");
const file = fileInput.files[0]; // First selected file
`,
  },
  {
    title: "Form Validation",
    description:
      "Validate user input before submitting the form.",
    language: "JavaScript",
    code: `// Form Validation - Making sure data is correct

const form = document.querySelector("#signupForm");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop submission
  
  // Get values
  const username = form.elements.username.value.trim();
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  
  // Validation
  let errors = [];
  
  // Check if username is empty
  if (!username) {
    errors.push("Username is required");
    highlightField(form.elements.username);
  }
  
  // Check username length
  if (username.length < 3) {
    errors.push("Username must be at least 3 characters");
  }
  
  // Check email format
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  if (!emailRegex.test(email)) {
    errors.push("Invalid email format");
    highlightField(form.elements.email);
  }
  
  // Check password strength
  if (password.length < 8) {
    errors.push("Password must be at least 8 characters");
    highlightField(form.elements.password);
  }
  
  // Check if passwords match
  const confirmPassword = form.elements.confirmPassword.value;
  if (password !== confirmPassword) {
    errors.push("Passwords do not match");
    highlightField(form.elements.confirmPassword);
  }
  
  // Show errors or submit
  if (errors.length > 0) {
    showErrors(errors);
  } else {
    submitForm({ username, email, password });
  }
});

function highlightField(field) {
  field.style.borderColor = "red";
  field.classList.add("error");
  
  // Remove highlight on input
  field.addEventListener("input", () => {
    field.style.borderColor = "";
    field.classList.remove("error");
  }, { once: true });
}

function showErrors(errors) {
  const errorDiv = document.querySelector("#errors");
  errorDiv.innerHTML = errors.map(err => \`<p>\${err}</p>\`).join("");
  errorDiv.style.display = "block";
}
`,
  },
  {
    title: "Form Events",
    description:
      "Handle different form events for better user experience.",
    language: "JavaScript",
    code: `// Form Events - React to user interactions

const form = document.querySelector("#myForm");

// 1. Submit event
form.addEventListener("submit", (e) => {
  e.preventDefault();
  console.log("Form submitted!");
});

// 2. Input event (real-time as user types)
const nameInput = document.querySelector("#name");
nameInput.addEventListener("input", (e) => {
  console.log("Current value:", e.target.value);
});

// 3. Change event (when value changes and loses focus)
const countrySelect = document.querySelector("#country");
countrySelect.addEventListener("change", (e) => {
  console.log("Selected:", e.target.value);
  
  // Load states for selected country
  loadStates(e.target.value);
});

// 4. Focus event (when input is clicked/selected)
nameInput.addEventListener("focus", () => {
  console.log("Input focused");
  nameInput.parentElement.classList.add("focused");
});

// 5. Blur event (when clicking away from input)
nameInput.addEventListener("blur", () => {
  console.log("Input blurred");
  nameInput.parentElement.classList.remove("focused");
  
  // Validate on blur
  if (nameInput.value.length < 3) {
    showError(nameInput, "Name must be at least 3 characters");
  }
});

// 6. Key events
nameInput.addEventListener("keydown", (e) => {
  // Allow only letters and spaces
  if (!/^[a-zA-Z\\s]$/.test(e.key) && e.key !== "Backspace") {
    e.preventDefault();
  }
});

// Practical: Real-time validation
const emailInput2 = document.querySelector("#email");

emailInput2.addEventListener("input", (e) => {
  const value = e.target.value;
  const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
  
  emailInput2.classList.toggle("valid", isValid);
  emailInput2.classList.toggle("invalid", !isValid && value.length > 0);
  
  const message = document.querySelector("#emailMessage");
  message.textContent = isValid ? "✓ Valid email" : "✗ Invalid email";
  message.className = isValid ? "success" : "error";
});
`,
  },
  {
    title: "Practical Form Examples",
    description:
      "Real-world form handling examples with JavaScript.",
    language: "JavaScript",
    code: `// Practical Form Examples

// Example 1: Contact Form with AJAX
async function handleContactForm(e) {
  e.preventDefault();
  
  const form = e.target;
  const submitBtn = form.querySelector("button[type='submit']");
  const originalText = submitBtn.textContent;
  
  // Show loading state
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";
  
  try {
    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Send to server
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    
    if (response.ok) {
      // Success
      showSuccess("Message sent successfully!");
      form.reset();
    } else {
      throw new Error("Failed to send");
    }
  } catch (error) {
    showError("Failed to send message. Please try again.");
  } finally {
    // Reset button
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
  }
}

// Example 2: Multi-step Form
let currentStep = 1;
const totalSteps = 3;

function showStep(step) {
  document.querySelectorAll(".step").forEach(s => s.style.display = "none");
  const selector = ".step-" + step;
  document.querySelector(selector).style.display = "block";
}

function nextStep() {
  if (validateStep(currentStep)) {
    currentStep++;
    showStep(currentStep);
    
    if (currentStep === totalSteps) {
      document.querySelector("#finishBtn").style.display = "block";
    }
  }
}

document.querySelector("#nextBtn").addEventListener("click", nextStep);

// Example 3: Dynamic Fields
const addPhoneBtn = document.querySelector("#addPhone");
const phoneContainer = document.querySelector("#phoneContainer");

addPhoneBtn.addEventListener("click", () => {
  const phoneInput = document.createElement("input");
  phoneInput.type = "tel";
  phoneInput.name = "phone[]";
  phoneInput.placeholder = "Phone number";
  
  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "Remove";
  removeBtn.addEventListener("click", () => {
    phoneInput.remove();
    removeBtn.remove();
  });
  
  phoneContainer.appendChild(phoneInput);
  phoneContainer.appendChild(removeBtn);
});

// Example 4: Character Counter
const bioInput = document.querySelector("#bio");
const bioCounter = document.querySelector("#bioCounter");
const maxLength = 500;

bioInput.addEventListener("input", () => {
  const remaining = maxLength - bioInput.value.length;
  bioCounter.textContent = remaining;
  
  if (remaining < 50) {
    bioCounter.style.color = "red";
  } else {
    bioCounter.style.color = "green";
  }
});
`,
  },
];

interface Concept {
  icon: string;
  title: string;
  body: string;
  isCode?: boolean;
  code?: string;
}

const concepts: Concept[] = [
  {
    icon: "📋",
    title: "Form Data",
    body: "Use FormData API to collect form values. Easy and standardized.",
  },
  {
    icon: "✅",
    title: "Validation",
    body: "Validate input before submit. Check required fields, formats, and lengths.",
    isCode: true,
    code: "formData.get('name')\nObject.fromEntries(formData)\ninput.value",
  },
  {
    icon: "🎯",
    title: "Form Events",
    body: "submit, input, change, focus, blur. Use submit event to handle form submission.",
  },
  {
    icon: "💡",
    title: "Best Practices",
    body: "Always prevent default submit. Validate client-side AND server-side. Show loading states.",
  },
];

export default function FormsHandlingPage() {
  const navigate = useNavigate();

  const handleTryItYourself = useCallback(
    (code: string, language: "JavaScript") => {
      navigate("/all-compilers", { state: { code, language } });
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-br from-green-600 to-teal-700 text-white px-6 py-14 text-center">
        <span className="inline-block bg-white/20 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
          DOM Manipulation
        </span>
        <h1 className="text-4xl font-bold mb-3">Forms Handling</h1>
        <p className="text-green-200 text-base max-w-xl mx-auto leading-relaxed">
          Collect and validate user input from HTML forms.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
        <section>
          <h2 className="text-xl font-bold text-gray-800 mb-5">Core Concepts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {concepts.map((c) => (
              <div key={c.title} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className="text-2xl mb-2">{c.icon}</div>
                <h3 className="font-semibold text-gray-800 mb-2">{c.title}</h3>
                {c.isCode ? (
                  <pre className="bg-gray-900 text-green-300 rounded-xl p-4 text-xs overflow-x-auto leading-relaxed font-mono">{c.code}</pre>
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed">{c.body}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-xl font-bold text-gray-800">Examples</h2>
          {examples.map((ex, index) => (
            <div key={ex.title} className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 px-6 pt-6 pb-2">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center">{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-gray-800 text-base">{ex.title}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{ex.description}</p>
                </div>
              </div>
              <div className="mx-6 mb-4 mt-3">
                <div className="flex items-center justify-between bg-gray-800 rounded-t-xl px-4 py-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-yellow-400" />
                    <span className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <span className="text-gray-400 text-xs font-mono">{ex.language}</span>
                </div>
                <pre className="bg-gray-900 text-gray-100 rounded-b-xl p-5 text-sm overflow-x-auto leading-relaxed font-mono whitespace-pre">{ex.code}</pre>
              </div>
              <div className="px-6 pb-5">
                <button onClick={() => handleTryItYourself(ex.code, ex.language)} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 active:scale-95 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-150">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-6.586-3.796A1 1 0 006.5 8.232v7.536a1 1 0 001.666.748l6.586-3.796a1 1 0 000-1.552z" />
                  </svg>
                  Try it Yourself
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}