export default function updateStudentGradeByCity(students, city, newGrades) {
  const gradesById = new Map(newGrades.map(({ studentId, grade }) => [studentId, grade]));

  return students.filter(({ location }) => location === city).map((student) => ({
    ...student,
    grade: gradesById.has(student.id) ? gradesById.get(student.id) : 'N/A',
  }));
}
