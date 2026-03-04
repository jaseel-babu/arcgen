<div align="center">
  <h1>🚀 ArchGen</h1>
  <p><strong>A Flutter Clean Architecture CLI Generator powered by Google's Gemini AI</strong></p>
  <img src="https://img.shields.io/badge/Flutter-Clean_Architecture-02569B?logo=flutter&logoColor=white" alt="Flutter" />
  <img src="https://img.shields.io/badge/AI-Gemini-8E75B2?logo=googlebard&logoColor=white" alt="Gemini" />
  <img src="https://img.shields.io/badge/Node.js-CLI-339933?logo=node.js&logoColor=white" alt="Node.js" />
</div>

<br>

**ArchGen** is an intelligent command-line interface (CLI) tool designed for Flutter developers. Instead of writing tedious boilerplate for Clean Architecture, ArchGen uses Gemini AI to automatically generate your Entities, Models, Repositories, Data Sources, Use Cases, BLoCs, and Tests—all from a single API JSON response.

---

## ✨ Features
- 🧠 **AI-Powered Code Generation:** Understands complex nested JSON and maps it intelligently.
- 🏗️ **Strict Clean Architecture:** Generates Domain, Data, and Presentation layers.
- ⚡ **Dynamic Model Selection:** Choose between `gemini-2.5-flash`, `gemini-1.5-pro`, and more directly from the CLI.
- 🛡️ **Production-Ready Code:** Includes Null Safety, Equatable, dartz Either, and Dio error handling.
- 🧪 **Auto-Generated Tests:** Automatically writes base BLoC and UseCase tests.

---

## 📋 Prerequisites

Before you install ArchGen, you need:
1. **Node.js**: Download and install from [Node.js Official Website](https://nodejs.org/). (v18+ recommended)
2. **Gemini API Key**: Get a free API key from [Google AI Studio](https://aistudio.google.com/).

---

## 🚀 Installation

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/archgen.git
cd archgen
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Your API Key
Create a `.env` file in the root of the ArchGen repository (or rename the `.env.example` file) and add your key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Install Globally
Link the CLI globally so you can run it from *any* folder on your machine:
```bash
npm link
```
*(Alternatively, you can run `npm install -g .`)*

## ⚙️ Configuration (Optional)

By default, ArchGen creates folders inside `lib/features/`. However, you can customize this base path (e.g., if you use `lib/src/features`) and set your preferred default AI model.

Run the init command inside your Flutter project:
```bash
archgen init
```

This will generate an `archgen.json` file in your directory:
```json
{
  "basePath": "lib/features",
  "defaultModel": "gemini-2.5-flash"
}
```
You can edit these values to suit your team's architecture preferences. The CLI will automatically detect and respect this file when you run `archgen`.

---

## 💻 Usage

Now that ArchGen is installed globally, navigate to any Flutter project on your computer:

```bash
cd /path/to/my_flutter_app
```

Make sure your Flutter project has a `lib/` directory. Run the tool:

```bash
archgen
```

### The Interactive Prompt
The CLI will ask you a series of questions:
1. **Feature Name:** e.g., `user_profile` (snake_case)
2. **API Endpoint:** e.g., `/api/v1/profile`
3. **HTTP Method:** GET, POST, PUT, or DELETE
4. **Gemini AI Model:** `gemini-2.5-flash` (recommended), `gemini-1.5-pro`, etc.
5. **Sample JSON:** Paste a valid JSON response from your API.

### Output
Within 15-30 seconds, ArchGen will build this exact folder structure in your project:
```text
lib/features/user_profile/
├── data/
│   ├── datasources/user_profile_remote_datasource.dart
│   ├── models/user_profile_model.dart
│   └── repositories/user_profile_repository_impl.dart
├── domain/
│   ├── entities/user_profile.dart
│   ├── repositories/user_profile_repository.dart
│   └── usecases/get_user_profile.dart
└── presentation/
    └── bloc/user_profile_bloc.dart
test/user_profile_usecase_test.dart
```

---

## 📦 Required Packages in Your Flutter App

Because ArchGen generates production-ready code using standard Flutter libraries, ensure your Flutter `pubspec.yaml` includes the following:

```yaml
dependencies:
  flutter:
    sdk: flutter
  flutter_bloc: ^8.1.3
  equatable: ^2.0.5
  dartz: ^0.10.1
  dio: ^5.4.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  bloc_test: ^9.1.5
  mocktail: ^1.0.1
```

---

## 🤝 Contributing
Contributions are highly welcome! Feel free to open issues or submit pull requests to make ArchGen even better.

## 📄 License
This project is licensed under the MIT License.
