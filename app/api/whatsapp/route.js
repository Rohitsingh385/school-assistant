import { getStudentsWithRisk, findStudentByName, getStudentsByClass } from '@/app/data/students'

export async function POST(req) {
  const body = await req.json()
  const message = body.message.toLowerCase()
  const phoneNumber = body.phoneNumber // Parent's WhatsApp number
  
  let reply = ''

  // Query: Risk dashboard data
  if (message.includes('at-risk') || message.includes('at risk')) {
    const atRiskStudents = getStudentsWithRisk().filter(s => s.risk.level === 'High')
    if (atRiskStudents.length === 0) {
      reply = 'No high-risk students found.'
    } else {
      reply = `High Risk Students (${atRiskStudents.length}):\n\n`
      atRiskStudents.forEach(student => {
        reply += `${student.name} (${student.class})\n`
        reply += `Risk Score: ${student.risk.score}%\n`
        reply += `Factors: ${student.risk.factors.join(', ')}\n\n`
      })
    }
  }

  // Query: Specific student info
  else if (message.includes('arjun')) {
    const student = findStudentByName('arjun')
    if (student) {
      const risk = getStudentsWithRisk().find(s => s.id === student.id).risk
      reply = `${student.name}\n\n`
      reply += `Class: ${student.class}\n`
      reply += `Attendance: ${student.attendance}% (${student.presentDays}/${student.totalDays} days)\n`
      reply += `Average Marks: ${student.averageMarks}%\n`
      reply += `Fees Paid: ${student.fees.paid ? 'Yes' : 'No'}\n`
      reply += `Pending Fees: ₹${student.fees.pending}\n`
      reply += `Risk Level: ${risk.level} (Score: ${risk.score}%)\n`
      reply += `Risk Factors: ${risk.factors.length > 0 ? risk.factors.join(', ') : 'None'}`
    } else {
      reply = 'Student not found.'
    }
  }

  // Query: Class statistics
  else if (message.includes('10a') || message.includes('class 10a')) {
    const classStudents = getStudentsByClass('10A')
    if (classStudents.length === 0) {
      reply = 'Class not found.'
    } else {
      const classWithRisk = classStudents.map(s => ({
        ...s,
        risk: getStudentsWithRisk().find(sr => sr.id === s.id).risk
      }))
      const avgAttendance = (classStudents.reduce((sum, s) => sum + s.attendance, 0) / classStudents.length).toFixed(1)
      const avgMarks = (classStudents.reduce((sum, s) => sum + s.averageMarks, 0) / classStudents.length).toFixed(1)
      const highRiskCount = classWithRisk.filter(s => s.risk.level === 'High').length
      
      reply = `Class 10A Statistics:\n\n`
      reply += `Total Students: ${classStudents.length}\n`
      reply += `Average Attendance: ${avgAttendance}%\n`
      reply += `Average Marks: ${avgMarks}%\n`
      reply += `High Risk Students: ${highRiskCount}\n\n`
      reply += `Students: ${classStudents.map(s => s.name).join(', ')}`
    }
  }

  // Query: Dashboard request
  else if (message.includes('dashboard') || message.includes('risk score')) {
    const allWithRisk = getStudentsWithRisk()
    const highRisk = allWithRisk.filter(s => s.risk.level === 'High')
    const mediumRisk = allWithRisk.filter(s => s.risk.level === 'Medium')
    
    reply = `Dashboard Summary:\n\n`
    reply += `Total Students: ${allWithRisk.length}\n`
    reply += `High Risk: ${highRisk.length}\n`
    reply += `Medium Risk: ${mediumRisk.length}\n`
    reply += `Low Risk: ${allWithRisk.length - highRisk.length - mediumRisk.length}\n\n`
    reply += `View full dashboard: [Your deployed URL]/dashboard`
  }

  // Default response
  else {
    reply = `I can help with:\n\n`
    reply += `• "Which students are at-risk?"\n`
    reply += `• "Tell me about Arjun"\n`
    reply += `• "How is Class 10A doing?"\n`
    reply += `• "Show me dashboard"\n\n`
    reply += `Or ask any custom question!`
  }

  return Response.json({
    reply: reply,
    phoneNumber: phoneNumber
  })
}
