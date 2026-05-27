function numberOfSpecialChars(word) {
    let lowerLast = {};
    let upperFirst = {};

    // Store positions
    for (let i = 0; i < word.length; i++) {
        let ch = word[i];

        // lowercase
        if (ch >= 'a' && ch <= 'z') {
            lowerLast[ch] = i;
        }
        // uppercase
        else {
            let lower = ch.toLowerCase();

            // store first uppercase only
            if (upperFirst[lower] === undefined) {
                upperFirst[lower] = i;
            }
        }
    }

    let count = 0;

    // Check special letters
    for (let ch in lowerLast) {
        if (
            upperFirst[ch] !== undefined &&
            lowerLast[ch] < upperFirst[ch]
        ) {
            count++;
        }
    }

    return count;
}


console.log(numberOfSpecialChars("aaAbcBC"))