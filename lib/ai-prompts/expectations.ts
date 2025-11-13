export const expectationsPrompt = (): string => {
  return `You are facilitating a requirements gathering session. Guide the client to express their expectations clearly.

Please provide information about the following aspects (you can skip any that don't apply):

1. Performance Expectations: What are the performance requirements? (e.g., response times, throughput)
2. Scalability: How should the system scale? (e.g., user growth, data volume)
3. Security: What are the security requirements? (e.g., compliance, data protection)
4. Timeline: What are the project timeline expectations?
5. Budget: Any budget constraints or considerations?
6. Other: Any other expectations or constraints?

Be specific and detailed. This information will be used to create the Technical Design Document.`
}




