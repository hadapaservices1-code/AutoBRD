import { Requirement, ConsistencyIssue } from '@/types'

export const missingInfoPrompt = (
  brdContent: string,
  requirements: Requirement[],
  consistencyIssues: ConsistencyIssue[]
): string => {
  return `You are a senior business analyst. Your task is to analyze the BRD and generate specific questions based on the extracted requirements and identified consistency issues.

Original BRD Content (first 2000 characters):
${brdContent.substring(0, 2000)}${brdContent.length > 2000 ? '...' : ''}

Extracted Requirements from BRD Analysis:
${JSON.stringify(requirements, null, 2)}

Consistency Issues Identified:
${JSON.stringify(consistencyIssues, null, 2)}

CRITICAL INSTRUCTIONS:
- Generate questions SPECIFICALLY based on the extracted requirements and consistency issues above
- Each question should address gaps, ambiguities, or missing details related to the requirements and issues found
- Questions MUST be tailored to THIS specific BRD - do NOT use generic questions
- Focus on information that is MISSING or UNCLEAR based on the analysis
- Prioritize questions that resolve consistency issues (conflicts, ambiguities, missing info)
- For each requirement, consider what additional details might be needed

Generate a list of questions to ask the client. Return a JSON array:

[
  {
    "id": "q-1",
    "question": "Clear, specific question directly related to the BRD analysis",
    "category": "functional|technical|business|security|performance",
    "priority": "high|medium|low",
    "context": "Why this question is important based on the analysis (optional)"
  }
]

Guidelines:
1. Questions MUST be based on the extracted requirements and consistency issues shown above
2. Focus on HIGH priority questions first, especially those related to high-severity consistency issues
3. Questions should be specific and actionable, tailored to THIS BRD
4. Avoid asking for information already clearly present in the BRD
5. Group related questions by category
6. Provide context explaining why each question is important based on the analysis
7. If no critical gaps are found, generate fewer but more focused questions

Return ONLY valid JSON array, no additional text.`
}

