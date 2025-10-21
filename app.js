const path = require('path');
const fs = require('fs');
const csv = require('csv-parser');
const { createObjectCsvWriter } = require('csv-writer');
const { trimWhiteSpace, replaceNull, normalizeCityNames, convertAgewithValid, derviceIsAdult } = require('./util/transformationRules');

function readCSV(path) {
    // Streams in Node are not synchronous — they work in the background.
    // The 'data' and 'end' events happen over time as the file is read.
    // Wrapping this logic in a Promise lets us "wait" for the entire stream
    // to finish before continuing.
    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(path)
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', reject);
    });
}

function cleanAndTransform(data) {

    const transformed = [];

    for (let row of data) {

        row = trimWhiteSpace(row);

        row = replaceNull(row);

        row = normalizeCityNames(row);

        row = convertAgewithValid(row);

        row = derviceIsAdult(row);

        transformed.push(row);
    }

    return transformed;
}

async function writeCSV(path, data) {
    // Create CSV writer instance
    const csvWriter = createObjectCsvWriter({
        path: path,
        header: [
            { id: 'name', title: 'Name' },
            { id: 'age', title: 'Age' },
            { id: 'city', title: 'City' },
            { id: 'isAdult', title: 'IsAdult' },
            { id: 'validAge', title: 'ValidAge' }
        ],
    });

    // Streams run asynchronously — writing happens in the background.
    // Using 'await' ensures we only continue once the file is completely written.
    await csvWriter.writeRecords(data);

}

async function runETL() {

    const inputPath = path.join(__dirname, 'data', 'input.csv');
    console.log(inputPath);
    const outputPath = path.join(__dirname, 'output', 'output.csv');
    console.log(outputPath);

    // 1. Extract
    const rawData = await readCSV(inputPath);
    console.log(rawData);


    // 2. Transform
    const cleanedData = cleanAndTransform(rawData);
    console.log(cleanedData);


    // 3. Load
    writeCSV(outputPath, cleanedData);
}

runETL();