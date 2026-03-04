#!/usr/bin/env node

import dotenv from 'dotenv';
import inquirer from 'inquirer';
import { checkIfFeatureExists, writeFeatureFiles } from './fileWriter.js';
import { generateArchitecture } from './prompt.js';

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
    // Fallback if not physically present in CLI folder
    dotenv.config();
}

async function run() {
    const args = process.argv.slice(2);
    if (args[0] === 'init') {
        const configPath = path.join(process.cwd(), 'archgen.json');
        if (fs.existsSync(configPath)) {
            console.log('⚠️ archgen.json already exists in this directory.');
        } else {
            const defaultConfig = {
                "basePath": "lib/features",
                "defaultModel": "gemini-2.5-flash"
            };
            fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
            console.log('✅ Created archgen.json! You can now customize your base path and default model.\\n');
        }
        process.exit(0);
    }

    let basePath = 'lib/features';
    let defaultModel = 'gemini-2.5-flash';
    const configPath = path.join(process.cwd(), 'archgen.json');
    if (fs.existsSync(configPath)) {
        try {
            const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
            if (config.basePath) basePath = config.basePath;
            if (config.defaultModel) defaultModel = config.defaultModel;
            console.log(`⚙️  Loaded configuration from archgen.json (basePath: ${basePath})\\n`);
        } catch (e) {
            console.warn('⚠️ Could not parse archgen.json. Using defaults.\\n');
        }
    }

    console.log('========================================');
    console.log('            ArchGen CLI                 ');
    console.log(' Flutter Clean Architecture Generator   ');
    console.log('========================================\\n');

    try {
        const answers = await inquirer.prompt([
            {
                type: 'input',
                name: 'featureName',
                message: 'Feature Name (snake_case):',
                validate: input => {
                    if (!input) return 'Feature name is required!';
                    if (!/^[a-z_][a-z0-9_]*$/.test(input)) return 'Must be valid snake_case';
                    return true;
                }
            },
            {
                type: 'input',
                name: 'endpoint',
                message: 'API Endpoint (e.g., /api/v1/users):',
                validate: input => input ? true : 'API endpoint is required!'
            },
            {
                type: 'list',
                name: 'method',
                message: 'HTTP Method:',
                choices: ['GET', 'POST', 'PUT', 'DELETE']
            },
            {
                type: 'list',
                name: 'modelName',
                message: 'Select Gemini AI Model:',
                choices: ['gemini-2.5-flash', 'gemini-1.5-pro', 'gemini-1.5-flash'],
                default: defaultModel
            },
            {
                type: 'input',
                name: 'jsonSample',
                message: 'Sample JSON Response (Paste valid JSON string here):',
                validate: input => {
                    try {
                        JSON.parse(input);
                        return true;
                    } catch (e) {
                        return 'Please enter valid JSON.';
                    }
                }
            }
        ]);

        if (checkIfFeatureExists(answers.featureName, basePath)) {
            const { overwrite } = await inquirer.prompt([
                {
                    type: 'confirm',
                    name: 'overwrite',
                    message: `Feature '${answers.featureName}' already exists. Overwrite files?`,
                    default: false
                }
            ]);

            if (!overwrite) {
                console.log('\\nOperation cancelled by user.');
                process.exit(0);
            }
        }

        let success = false;
        let retries = 0;
        const maxRetries = 3;

        while (!success && retries < maxRetries) {
            try {
                console.log('\\n🚀 Contacting Gemini API. AI is writing your clean architecture... (This may take ~10-30s)');
                const generatedData = await generateArchitecture(
                    answers.featureName,
                    answers.endpoint,
                    answers.method,
                    answers.jsonSample,
                    answers.modelName
                );

                console.log('✅ Valid response received! Validating and writing files...');
                writeFeatureFiles(answers.featureName, generatedData, basePath);
                success = true;

                console.log('\\n========================================');
                console.log(`🎉 Feature '${answers.featureName}' generated successfully!`);
                console.log('========================================');
            } catch (error) {
                console.error(`\\n❌ Gemini Error: ${error.message}`);
                retries++;

                if (retries < maxRetries) {
                    const { retry } = await inquirer.prompt([
                        {
                            type: 'confirm',
                            name: 'retry',
                            message: 'Would you like to retry generating via Gemini API?',
                            default: true
                        }
                    ]);

                    if (!retry) {
                        console.log('\\nOperation cancelled by user.');
                        process.exit(1);
                    }
                } else {
                    console.error('\\n❌ Max retries reached. Please verify your GEMINI_API_KEY, network, and sample JSON.');
                    process.exit(1);
                }
            }
        }

    } catch (error) {
        console.error(`\\n❌ CLI Unexpected error: ${error.message}`);
        process.exit(1);
    }
}

run();
