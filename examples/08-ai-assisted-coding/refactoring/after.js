const PASSING_GRADE = 7
const RECOVERY_GRADE = 5

function average(grades) {
  const total = grades.reduce((sum, grade) => sum + grade, 0)
  return total / grades.length
}

function getStatus(grade) {
  if (grade >= PASSING_GRADE) return 'aprovado'
  if (grade >= RECOVERY_GRADE) return 'recuperação'
  return 'reprovado'
}

export function calculateResults(students) {
  return students.map((student) => {
    const media = average(student.n)
    return { nome: student.nome, media, status: getStatus(media) }
  })
}
