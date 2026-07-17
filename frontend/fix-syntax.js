const fs = require('fs');
const path = require('path');
const vm = require('vm');

const filePath = path.join(__dirname, 'gesture-control.js');
let code = fs.readFileSync(filePath, 'utf8');

const target = '$&&(s?(n.className&&typeof n.className=="string"&&(n.className.toLowerCase().includes("card")||n.className.toLowerCase().includes("grid"))||(s=n)):s=n)';
const replacement = '$&&(s?(n.className&&typeof n.className=="string"&&(n.className.toLowerCase().includes("card")||n.className.toLowerCase().includes("grid"))||(s=n)):(s=n))';

if (!code.includes(target)) {
    console.error('ERROR: Target string not found in gesture-control.js');
    process.exit(1);
}

const newCode = code.replace(target, replacement);

try {
    // Attempt to compile the new code using vm.Script to verify syntax validity
    new vm.Script(newCode);
    console.log('Syntax check passed!');
    fs.writeFileSync(filePath, newCode, 'utf8');
    console.log('SUCCESS: Syntax fixed and written successfully!');
} catch (err) {
    console.error('Syntax check failed:', err);
    process.exit(1);
}
