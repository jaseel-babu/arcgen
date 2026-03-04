# 🚀 ArchGen: Flutter Clean Architecture AI CLI
**Presentation Notes & Outline**

*Welcome to the presentation! These notes will help you walk your team or audience through the new `archgen` tool.*

---

## Slide 1: The Problem
**Title:** The Pain of Clean Architecture
* **Context:** Clean architecture is the gold standard for scalable Flutter applications. It separates code into Data, Domain, and Presentation layers.
* **The Struggle:** Writing the boilerplate for a single feature is extremely slow. We have to create:
  * Entities & Models
  * Abstract & Concrete Repositories
  * Remote Datasources
  * Use Cases
  * BLoCs (Events & States)
  * Unit Tests (often skipped due to time constraints)
* **Impact:** Development speed drops drastically when starting a new API integration. It's repetitive, error-prone, and soul-crushing.

---

## Slide 2: The Solution
**Title:** Meet `ArchGen` - Your AI Architect
* **What is it?** A Node.js-based Command-Line Interface (CLI) tool.
* **How it helps:** Instead of writing 10 files manually, developers just run `archgen`, answer 4 quick questions, and paste a sample JSON response.
* **The Magic:** Instead of using rigid templates, `ArchGen` leverages the raw intelligence of **Google’s Gemini AI** (gemini-2.5-flash) to write production-ready Dart code.

---

## Slide 3: Live Demo / Walkthrough
**Title:** How It Works in Action
*(Take the audience through the developer flow)*

1. **Invoke:** The developer runs `archgen` globally in their terminal from any Flutter project.
2. **Input:** It asks for:
   * Feature Name (e.g., `user_profile`)
   * API Endpoint (e.g., `/api/v1/profile`)
   * HTTP Method (GET/POST)
   * A sample JSON response from the backend.
3. **Execution:** The CLI securely contacts Gemini with a strict system prompt.
4. **Scaffolding:** Within 10-15 seconds, it automatically creates the precise Clean Architecture folder structure (`lib/features/user_profile/...`).
5. **Code Generation:** It writes all 8 necessary Dart files (including tests!), complete with Null Safety, Equatable, dartz Either, and Dio error handling.

---

## Slide 4: Under the Hood
**Title:** The Tech Stack
* **Node.js:** Powers the CLI.
* **Inquirer.js:** Creates the beautiful, interactive prompt menu in the terminal.
* **Dotenv:** Secures the Gemini API key locally.
* **Node `fs` Module:** Reads and writes the complex directory trees dynamically.
* **Google Generative AI SDK:** Connects our terminal to Gemini.

*Key takeaway for Flutter Devs: Node.js allows us to do powerful native file-system operations on our Mac/PC to build tools that assist our mobile development lifecycle.*

---

## Slide 5: The "A-ha" Moment
**Title:** Why NOT just use a template generator (like Mason)?
* Template generators require you to map JSON keys to variables manually. They break easily on complex, nested JSON objects.
* By using **Gemini**, `ArchGen` literally reads the sample JSON and *understands* its structure. 
* It can intelligently figure out lists, nested models, string parsing, and instantly write the correct `fromJson` factory methods in Dart without any manual mapping.

---

## Slide 6: The Impact
**Title:** ROI and Future Outlook
* **Time Saved:** Reduces 1-2 hours of boilerplate coding to just 15 seconds per API endpoint.
* **Consistency:** Ensures junior and senior developers alike adhere to the strict Clean Architecture standards without fail.
* **Test Coverage:** AI writes the baseline BLoC and UseCase tests automatically, improving our CI/CD pipeline reliability.

---

## Q&A
*Prepare to answer questions about:*
* *Can we customize the AI prompt to use Riverpod instead of BLoC?* (Hint: Yes, just change the instruction in `prompt.js`!)
* *How do we share this?* (Since it's a Node package, we can eventually publish it to NPM or keep it internal on GitHub.)
