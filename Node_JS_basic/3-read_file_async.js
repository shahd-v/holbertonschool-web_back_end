const fs = require('fs');

function countStudents(path) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, 'utf8', (error, content) => {
      if (error) {
        reject(new Error('Cannot load the database'));
        return;
      }

      const students = content.split(/\r?\n/).slice(1)
        .filter((line) => line.trim().length > 0)
        .map((line) => line.split(','));
      const fields = new Map();

      students.forEach(([firstName, , , field]) => {
        if (!fields.has(field)) fields.set(field, []);
        fields.get(field).push(firstName);
      });

      const lines = [`Number of students: ${students.length}`];
      fields.forEach((names, field) => {
        lines.push(`Number of students in ${field}: ${names.length}. List: ${names.join(', ')}`);
      });
      lines.forEach((line) => console.log(line));
      resolve(lines.join('\n'));
    });
  });
}

module.exports = countStudents;
