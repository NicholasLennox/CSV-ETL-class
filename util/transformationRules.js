
function trimWhiteSpace(row) {
    for (const key in row) {
        row[key] = row[key].trim();
    }

    return row;
}

function replaceNull(row) {
    // Replace missing or 'null' values with 'Unknown'
    for (const key in row) {
        if (!row[key] || row[key].toLowerCase() === 'null') {
            row[key] = 'Unknown';
        }
    }

    return row;
}

function normalizeCityNames(row) {
    // Normalize city names (capitalize first letter, rest lowercase)
    if (row.city && row.city !== 'Unknown') {
        const city = row.city.toLowerCase();
        const cityWords = city.split(' ');
        let cityFormatted = '';
        cityWords.forEach(word => {
            cityFormatted += word.charAt(0).toUpperCase() + word.slice(1);
            cityFormatted += ' ';
        });
        row.city = cityFormatted.trim();
    }

    return row;
}

function convertAgewithValid(row) {
    // Derive valid age field
    if (isNaN(Number(row.age))) {
        row.validAge = false;
    } else {
        row.validAge = true;
    }

    // Convert age to number
    row.age = isNaN(Number(row.age)) ? -1 : Number(row.age);

    return row;
}

function derviceIsAdult(row) {
    // Add a derived field for isAdult
    row.isAdult = row.age >= 18;

    return row;
}

module.exports = { trimWhiteSpace, replaceNull, normalizeCityNames, convertAgewithValid, derviceIsAdult };