const fs = require('fs/promises');
const fileName = 'notes.txt';

async function runFileCRUD() {
  try {
    // Create
    await fs.writeFile(fileName, 'FSD Workshop-I\n', 'utf-8');
    console.log('File created.');

    // Read original
    const originalContent = await fs.readFile(fileName, 'utf-8');
    console.log('Original content:\n' + originalContent.trim());

    // Update (append)
    await fs.appendFile(fileName, 'Learning Node.js file system module.', 'utf-8');
    const updatedContent = await fs.readFile(fileName, 'utf-8');
    console.log('Updated content:\n' + updatedContent);

    // Delete
    await fs.unlink(fileName);
    console.log('File deleted.');
  } catch (err) {
    console.error('Error performing file operation:', err.message);
  }
}

runFileCRUD();