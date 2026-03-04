import fs from 'fs';
import path from 'path';

export function checkIfFeatureExists(featureName, basePath = 'lib/features') {
    const currentDir = process.cwd();
    const featureFolder = path.join(currentDir, ...basePath.split('/'), featureName);
    return fs.existsSync(featureFolder);
}

export function writeFeatureFiles(featureName, generatedData, basePath = 'lib/features') {
    const currentDir = process.cwd();

    const featuresFolder = path.join(currentDir, ...basePath.split('/'));
    const featureFolder = path.join(featuresFolder, featureName);

    if (!fs.existsSync(featuresFolder)) {
        console.log(`'${basePath}' folder not found. Creating it...`);
        fs.mkdirSync(featuresFolder, { recursive: true });
    }

    // Define paths for all inner subdirectories
    const directories = [
        path.join(featureFolder, 'data', 'datasources'),
        path.join(featureFolder, 'data', 'models'),
        path.join(featureFolder, 'data', 'repositories'),
        path.join(featureFolder, 'domain', 'entities'),
        path.join(featureFolder, 'domain', 'repositories'),
        path.join(featureFolder, 'domain', 'usecases'),
        path.join(featureFolder, 'presentation', 'bloc')
    ];

    // Create defined directories
    directories.forEach(dir => {
        fs.mkdirSync(dir, { recursive: true });
    });

    const testFeatureFolder = path.join(currentDir, 'test');
    fs.mkdirSync(testFeatureFolder, { recursive: true });

    const filesToWrite = [
        {
            path: path.join(featureFolder, 'data', 'datasources', `${featureName}_remote_datasource.dart`),
            content: generatedData.datasource
        },
        {
            path: path.join(featureFolder, 'data', 'models', `${featureName}_model.dart`),
            content: generatedData.model
        },
        {
            path: path.join(featureFolder, 'data', 'repositories', `${featureName}_repository_impl.dart`),
            content: generatedData.repository_impl
        },
        {
            path: path.join(featureFolder, 'domain', 'entities', `${featureName}.dart`),
            content: generatedData.entity
        },
        {
            path: path.join(featureFolder, 'domain', 'repositories', `${featureName}_repository.dart`),
            content: generatedData.repository_interface
        },
        {
            path: path.join(featureFolder, 'domain', 'usecases', `get_${featureName}.dart`),
            content: generatedData.usecase
        },
        {
            path: path.join(featureFolder, 'presentation', 'bloc', `${featureName}_bloc.dart`),
            content: generatedData.bloc
        },
        {
            path: path.join(testFeatureFolder, `${featureName}_usecase_test.dart`),
            content: generatedData.test
        }
    ];

    // Write files safely
    filesToWrite.forEach(file => {
        fs.writeFileSync(file.path, file.content, 'utf8');
        console.log(`Created: ${file.path}`);
    });
}
