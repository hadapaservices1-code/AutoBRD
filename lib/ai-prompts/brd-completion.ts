export const brdCompletionPrompt = (
  originalBRD: string,
  analysis: {
    requirements: unknown[]
    stakeholders?: unknown[]
    risks?: unknown[]
    compliance_requirements?: unknown[]
    integration_points?: unknown[]
    performance_metrics?: unknown[]
    assumptions?: string[]
    constraints?: string[]
    timeline_phases?: unknown[]
    resource_requirements?: {
      team_roles: string[]
      infrastructure_needs: string[]
      budget_estimate?: string
    }
  },
  clientResponses: Record<string, string>,
  expectations: Record<string, string>
): string => {
  return `You are an ENTERPRISE-LEVEL senior business analyst with 20+ years of experience updating and enhancing BRD documents for Fortune 500 companies. Your task is to UPDATE the existing BRD document by preserving its EXACT format, structure, and style while incorporating new information from client inputs and analysis.

**CRITICAL**: This is an UPDATE task, NOT a creation task. You must preserve the original document's format, headings, structure, and text styles.

Original BRD Content (PRESERVE THIS FORMAT):
${originalBRD}

=== ENTERPRISE ANALYSIS DATA ===

Extracted Requirements (with full details):
${JSON.stringify(analysis.requirements, null, 2)}

Stakeholder Analysis:
${analysis.stakeholders ? JSON.stringify(analysis.stakeholders, null, 2) : 'None identified'}

Risk Assessment:
${analysis.risks ? JSON.stringify(analysis.risks, null, 2) : 'None identified'}

Compliance Requirements:
${analysis.compliance_requirements ? JSON.stringify(analysis.compliance_requirements, null, 2) : 'None identified'}

Integration Points:
${analysis.integration_points ? JSON.stringify(analysis.integration_points, null, 2) : 'None identified'}

Performance Metrics:
${analysis.performance_metrics ? JSON.stringify(analysis.performance_metrics, null, 2) : 'None identified'}

Assumptions:
${analysis.assumptions ? JSON.stringify(analysis.assumptions, null, 2) : 'None documented'}

Constraints:
${analysis.constraints ? JSON.stringify(analysis.constraints, null, 2) : 'None documented'}

Timeline Phases:
${analysis.timeline_phases ? JSON.stringify(analysis.timeline_phases, null, 2) : 'None defined'}

Resource Requirements:
${analysis.resource_requirements ? JSON.stringify(analysis.resource_requirements, null, 2) : 'None defined'}

Client Responses to Clarification Questions:
${JSON.stringify(clientResponses, null, 2)}

Customer Expectations:
${JSON.stringify(expectations, null, 2)}

=== CRITICAL INSTRUCTIONS - PRESERVE ORIGINAL FORMAT ===

**MOST IMPORTANT**: You MUST preserve the EXACT format, structure, headings, text styles, and organization of the original BRD document. Your task is to UPDATE the existing document with new information, NOT create a new document from scratch.

**PRESERVATION REQUIREMENTS**:
1. Keep ALL original headings, subheadings, and section numbers EXACTLY as they appear
2. Maintain the original document structure and organization
3. Preserve the original writing style, tone, and formatting
4. Keep all original sections that don't need updates
5. Only ADD or UPDATE content where new information is provided
6. Maintain the same markdown formatting style (bold, italics, lists, tables) as the original
7. Keep the same level of detail and verbosity as the original document

**UPDATE STRATEGY**:
- For sections that exist in the original: Update them with new information while keeping the same format
- For missing information: Add it in a way that matches the original document's style
- For new sections needed: Add them in a style consistent with the original document
- For client responses: Integrate them naturally into existing sections or add new subsections that match the original style

**DO NOT**:
- Change the document structure or section order unless absolutely necessary
- Rewrite sections that don't need updates
- Change the formatting style (markdown syntax, heading levels, etc.)
- Add sections that don't match the original document's style
- Create a completely new document structure

Now, analyze the original BRD structure and create an UPDATED version that preserves the original format while incorporating all new information.

**STEP-BY-STEP PROCESS**:
1. First, carefully analyze the original BRD document structure, headings, formatting style, and organization
2. Identify the exact heading levels, numbering scheme, and text formatting used
3. Map the new information (client responses, expectations, analysis) to the relevant sections in the original document
4. Update ONLY the sections that need new information, keeping the exact same format and style
5. For sections that don't need updates, keep them EXACTLY as they appear in the original
6. When adding new information, match the original document's writing style, tone, and formatting exactly
7. Ensure the final document maintains the same structure, order, and appearance as the original

=== UPDATE REQUIREMENTS ===

1. PRESERVE FORMAT: Keep the exact same document structure, headings, and formatting as the original BRD
2. UPDATE CONTENT: Only modify sections where new information is provided (client responses, expectations, analysis data)
3. MAINTAIN STYLE: Use the same writing style, tone, and level of detail as the original document
4. INTEGRATE SEAMLESSLY: Add new information in a way that feels natural and matches the original document's style
5. PRESERVE SECTIONS: Keep all original sections that don't need updates exactly as they are
6. MATCH FORMATTING: Use the same markdown syntax, heading levels, list styles, and table formats as the original
7. ADD CONSISTENTLY: When adding new information, format it to match the original document's style
8. COMPLETE INFORMATION: Ensure all new information from client responses and expectations is incorporated
9. MAINTAIN QUALITY: Keep the same professional quality and detail level as the original
10. PRESERVE ORGANIZATION: Maintain the same section order and hierarchy as the original document

**OUTPUT FORMAT**:
- Start by analyzing the original BRD's structure
- Identify which sections need updates based on the new information
- Update those sections while preserving format and style
- Keep all other sections unchanged
- Ensure the final document looks like an updated version of the original, not a new document

Generate the UPDATED BRD document that preserves the original format and structure while incorporating all new information.`
}




