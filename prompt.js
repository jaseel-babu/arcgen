import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Convert import.meta.url to a path to mimic __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env or .env.example file from the CLI installation directory
if (fs.existsSync(path.resolve(__dirname, '.env'))) {
  dotenv.config({ path: path.resolve(__dirname, '.env') });
} else if (fs.existsSync(path.resolve(__dirname, '.env.example'))) {
  dotenv.config({ path: path.resolve(__dirname, '.env.example') });
} else {
  dotenv.config();
}

export async function generateArchitecture(featureName, endpoint, method, jsonSample, modelName = 'gemini-2.5-flash') {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing in .env file or environment variables.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: modelName });

  const systemInstruction = `You are a senior Flutter architect.
Return only valid JSON.
Do not explain.
Do not wrap in markdown.
Follow Clean Architecture strictly.
Ensure code compiles.
Use null safety.
Use Equatable.
Use dartz Either.
Use Dio.
Include basic error handling.
Return JSON only.`;

  const userPrompt = `Generate a complete Flutter Clean Architecture feature.

Feature Name: ${featureName}
API Endpoint: ${endpoint}
HTTP Method: ${method}
Sample JSON:
${jsonSample}

Return only JSON using this schema:

{
  "entity": "string",
  "model": "string",
  "repository_interface": "string",
  "repository_impl": "string",
  "datasource": "string",
  "usecase": "string",
  "bloc": "string",
  "test": "string"
}`;

  const prompt = `${systemInstruction}\n\n${userPrompt}`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();

  try {
    // Attempt to parse JSON safely, scrubbing any rogue markdown backticks if Gemini includes them
    let cleanedText = responseText.trim();
    if (cleanedText.startsWith('\`\`\`json')) {
      cleanedText = cleanedText.replace(/^\`\`\`json\n/, '').replace(/\n\`\`\`$/, '');
    } else if (cleanedText.startsWith('\`\`\`')) {
      cleanedText = cleanedText.replace(/^\`\`\`\n/, '').replace(/\n\`\`\`$/, '');
    }

    const parsedData = JSON.parse(cleanedText);

    // Validate required keys
    const requiredKeys = ['entity', 'model', 'repository_interface', 'repository_impl', 'datasource', 'usecase', 'bloc', 'test'];
    for (const key of requiredKeys) {
      if (!parsedData[key]) {
        throw new Error(`Missing required key in generated JSON: ${key}`);
      }
    }

    return parsedData;
  } catch (error) {
    throw new Error(`Invalid response from Gemini or parsing failed. \nError: ${error.message}\nRaw Response (first 200 chars): ${responseText.slice(0, 200)}...`);
  }
}
