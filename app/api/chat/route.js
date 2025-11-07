import { GoogleGenerativeAI } from '@google/generative-ai'
import { students, getAtRiskStudents, findStudentByName, getStudentsByClass } from '@/app/data/students'

export async function POST(req) {
    const body = await req.json()
    const userMessage = body.message.toLowerCase()

    // Check if it's a simple school question we can answer directly

    // Question: At-risk students
    if (userMessage.includes('at-risk') || userMessage.includes('at risk') || userMessage.includes('risk')) {
        const atRisk = getAtRiskStudents()
        const names = atRisk.map(s => s.name).join(', ')
        return Response.json({
            reply: `${atRisk.length} students are at risk:\n\n${names}\n\n(Students with attendance < 75%, marks < 50, or pending fees)`
        })
    }

    // Question: Specific student info
    if (userMessage.includes('arjun')) {
        const student = findStudentByName('arjun')
        return Response.json({
            reply: `**${student.name}**\n\nClass: ${student.class}\nAttendance: ${student.attendance}% (${student.presentDays}/${student.totalDays} days)\nAverage Marks: ${student.averageMarks}%\nFees: ${student.fees.paid ? 'Paid ✅' : 'Pending ₹' + student.fees.pending}`
        })
    }

    // Question: Class 10A info
    if (userMessage.includes('10a') || userMessage.includes('class 10a')) {
        const classStudents = getStudentsByClass('10A')
        const avgAttendance = (classStudents.reduce((sum, s) => sum + s.attendance, 0) / classStudents.length).toFixed(1)
        return Response.json({
            reply: `**Class 10A Statistics:**\n\nTotal Students: ${classStudents.length}\nAverage Attendance: ${avgAttendance}%\n\nStudents: ${classStudents.map(s => s.name).join(', ')}`
        })
    }

    // For general questions, ask AI with context
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })

    // Give AI context about the school
    const systemPrompt = `You are a school assistant AI. You help with questions about students, attendance, fees, and grades.
  
Here's the student data you can reference:
${JSON.stringify(students, null, 2)}

Answer questions naturally and helpfully. If asked about specific students, use the data provided. If asked about at-risk students, mention those with attendance < 75%, marks < 50, or pending fees.`

    const result = await model.generateContent(systemPrompt + '\n\nUser question: ' + userMessage)
    const aiReply = result.response.text()

    return Response.json({ reply: aiReply })
}
