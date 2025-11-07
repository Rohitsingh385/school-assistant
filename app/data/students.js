// Fake student data for MVP
export const students = [
  {
    id: 1,
    name: 'Arjun Kumar',
    class: '10A',
    attendance: 92,
    totalDays: 25,
    presentDays: 23,
    fees: { paid: true, amount: 50000, pending: 0 },
    marks: { math: 85, science: 78, english: 82, hindi: 88 },
    averageMarks: 83
  },
  {
    id: 2,
    name: 'Priya Singh',
    class: '10A',
    attendance: 65,
    totalDays: 25,
    presentDays: 16,
    fees: { paid: false, amount: 50000, pending: 25000 },
    marks: { math: 45, science: 48, english: 52, hindi: 50 },
    averageMarks: 49
  },
  {
    id: 3,
    name: 'Rahul Sharma',
    class: '10B',
    attendance: 88,
    totalDays: 25,
    presentDays: 22,
    fees: { paid: true, amount: 50000, pending: 0 },
    marks: { math: 72, science: 75, english: 68, hindi: 70 },
    averageMarks: 71
  },
  {
    id: 4,
    name: 'Anjali Verma',
    class: '10A',
    attendance: 55,
    totalDays: 25,
    presentDays: 14,
    fees: { paid: false, amount: 50000, pending: 50000 },
    marks: { math: 38, science: 42, english: 40, hindi: 45 },
    averageMarks: 41
  },
  {
    id: 5,
    name: 'Rohan Gupta',
    class: '10B',
    attendance: 95,
    totalDays: 25,
    presentDays: 24,
    fees: { paid: true, amount: 50000, pending: 0 },
    marks: { math: 95, science: 92, english: 88, hindi: 90 },
    averageMarks: 91
  },
  {
    id: 6,
    name: 'Sneha Patel',
    class: '9A',
    attendance: 70,
    totalDays: 25,
    presentDays: 18,
    fees: { paid: true, amount: 45000, pending: 0 },
    marks: { math: 60, science: 58, english: 62, hindi: 65 },
    averageMarks: 61
  },
  {
    id: 7,
    name: 'Vikram Singh',
    class: '9B',
    attendance: 60,
    totalDays: 25,
    presentDays: 15,
    fees: { paid: false, amount: 45000, pending: 45000 },
    marks: { math: 35, science: 40, english: 38, hindi: 42 },
    averageMarks: 39
  },
  {
    id: 8,
    name: 'Kavya Reddy',
    class: '9A',
    attendance: 98,
    totalDays: 25,
    presentDays: 25,
    fees: { paid: true, amount: 45000, pending: 0 },
    marks: { math: 98, science: 96, english: 94, hindi: 95 },
    averageMarks: 96
  }
]


export function getAtRiskStudents() {
  return students.filter(student =>
    student.attendance < 75 ||
    student.averageMarks < 50 ||
    student.fees.pending > 0
  )
}


export function findStudentByName(name) {
  return students.find(student =>
    student.name.toLowerCase().includes(name.toLowerCase())
  )
}


export function getStudentsByClass(className) {
  return students.filter(student =>
    student.class.toLowerCase() === className.toLowerCase()
  )
}

export function calculateRiskScore(student) {
  let riskScore = 0
  let riskFactors = []

 
  if (student.attendance < 75) {
    riskScore += 30
    riskFactors.push(`Low attendance (${student.attendance}%)`)
  } else if (student.attendance < 85) {
    riskScore += 15
    riskFactors.push(`Moderate attendance (${student.attendance}%)`)
  }


  if (student.averageMarks < 40) {
    riskScore += 40
    riskFactors.push(`Very low marks (${student.averageMarks}%)`)
  } else if (student.averageMarks < 50) {
    riskScore += 35
    riskFactors.push(`Low marks (${student.averageMarks}%)`)
  } else if (student.averageMarks < 60) {
    riskScore += 20
    riskFactors.push(`Below average (${student.averageMarks}%)`)
  }

 
  if (student.fees.pending > 0) {
    riskScore += 20
    riskFactors.push(`Pending fees (₹${student.fees.pending})`)
  }

  return {
    score: Math.min(riskScore, 100),
    factors: riskFactors,
    level: riskScore >= 70 ? 'High' : riskScore >= 40 ? 'Medium' : 'Low'
  }
}


export function getStudentsWithRisk() {
  return students.map(student => ({
    ...student,
    risk: calculateRiskScore(student)
  }))
}
