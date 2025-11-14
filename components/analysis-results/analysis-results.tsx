'use client'

import { useState, useMemo, useCallback, memo } from 'react'
import type { BRDAnalysis } from '@/types'
import { AnimatedCard } from '@/components/ui/animated-card'
import { AnimatedText } from '@/components/ui/animated-text'
import { AnimatedButton } from '@/components/ui/animated-button'
import { motion, AnimatePresence } from 'framer-motion'

interface AnalysisResultsProps {
  analysis: BRDAnalysis
}

type TabType = 'overview' | 'requirements' | 'stakeholders' | 'risks' | 'compliance' | 'integrations' | 'metrics' | 'timeline' | 'resources'

// Memoized helper functions
const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'bg-red-100 text-red-800 border-red-300'
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    case 'low': return 'bg-green-100 text-green-800 border-green-300'
    default: return 'bg-gray-100 text-gray-800 border-gray-300'
  }
}

const getSeverityColor = (severity: string) => {
  switch (severity) {
    case 'high': return 'bg-red-100 text-red-800 border-red-300'
    case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    case 'low': return 'bg-blue-100 text-blue-800 border-blue-300'
    default: return 'bg-gray-100 text-gray-800 border-gray-300'
  }
}

const getRiskColor = (probability: string, impact: string) => {
  if (probability === 'high' && impact === 'high') return 'bg-red-100 text-red-800 border-red-300'
  if (probability === 'high' || impact === 'high') return 'bg-orange-100 text-orange-800 border-orange-300'
  return 'bg-yellow-100 text-yellow-800 border-yellow-300'
}

export const AnalysisResults = memo(function AnalysisResults({ analysis }: AnalysisResultsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [expandedRequirements, setExpandedRequirements] = useState<Set<string>>(new Set())

  // Memoize expensive computations
  const requirementsByCategory = useMemo(() => {
    return analysis.requirements.reduce((acc, req) => {
      const category = req.category || 'other'
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push(req)
      return acc
    }, {} as Record<string, typeof analysis.requirements>)
  }, [analysis.requirements])

  const toggleRequirement = useCallback((id: string) => {
    setExpandedRequirements(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const tabs: { id: TabType; label: string; count?: number }[] = useMemo(() => [
    { id: 'overview', label: 'Overview' },
    { id: 'requirements', label: 'Requirements', count: analysis.requirements.length },
    { id: 'stakeholders', label: 'Stakeholders', count: analysis.stakeholders?.length },
    { id: 'risks', label: 'Risks', count: analysis.risks?.length },
    { id: 'compliance', label: 'Compliance', count: analysis.compliance_requirements?.length },
    { id: 'integrations', label: 'Integrations', count: analysis.integration_points?.length },
    { id: 'metrics', label: 'Metrics', count: analysis.performance_metrics?.length },
    { id: 'timeline', label: 'Timeline', count: analysis.timeline_phases?.length },
    { id: 'resources', label: 'Resources' },
  ], [analysis])

  return (
    <div className="space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-3 sm:p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center flex-1 min-w-0">
            <motion.svg
              className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-2 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </motion.svg>
            <div className="min-w-0 flex-1">
              <AnimatedText variant="h3" className="text-black text-base sm:text-lg">
                Enterprise BRD Analysis Complete
              </AnimatedText>
              <p className="mt-1 text-gray-700 text-xs sm:text-sm">
                Comprehensive analysis with {analysis.requirements.length} requirements
                {analysis.consistency_issues.length > 0 && `, ${analysis.consistency_issues.length} issues`}
                {analysis.stakeholders && analysis.stakeholders.length > 0 && `, ${analysis.stakeholders.length} stakeholders`}
                {analysis.risks && analysis.risks.length > 0 && `, ${analysis.risks.length} risks identified`}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-1 overflow-x-auto pb-1 scrollbar-hide" aria-label="Tabs">
          {tabs.map((tab) => {
            if (tab.count === 0 || (tab.count === undefined && tab.id !== 'overview' && tab.id !== 'resources')) return null
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-2 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-t-lg transition-colors whitespace-nowrap flex-shrink-0
                  ${activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }
                `}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span className={`ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 rounded text-[10px] sm:text-xs ${
                    activeTab === tab.id ? 'bg-blue-500' : 'bg-gray-200'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <AnimatedCard>
                <h3 className="text-lg sm:text-xl font-bold mb-4 text-gray-900">Analysis Summary</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{analysis.requirements.length}</div>
                    <div className="text-sm text-gray-600">Requirements</div>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{analysis.stakeholders?.length || 0}</div>
                    <div className="text-sm text-gray-600">Stakeholders</div>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-red-600">{analysis.risks?.length || 0}</div>
                    <div className="text-sm text-gray-600">Risks Identified</div>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{analysis.compliance_requirements?.length || 0}</div>
                    <div className="text-sm text-gray-600">Compliance Items</div>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-600">{analysis.integration_points?.length || 0}</div>
                    <div className="text-sm text-gray-600">Integration Points</div>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">{analysis.performance_metrics?.length || 0}</div>
                    <div className="text-sm text-gray-600">Performance Metrics</div>
                  </div>
                </div>
              </AnimatedCard>

              {analysis.assumptions && analysis.assumptions.length > 0 && (
                <AnimatedCard>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">Assumptions</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {analysis.assumptions.map((assumption, idx) => (
                      <li key={idx}>{assumption}</li>
                    ))}
                  </ul>
                </AnimatedCard>
              )}

              {analysis.constraints && analysis.constraints.length > 0 && (
                <AnimatedCard>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">Constraints</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-700">
                    {analysis.constraints.map((constraint, idx) => (
                      <li key={idx}>{constraint}</li>
                    ))}
                  </ul>
                </AnimatedCard>
              )}

              {analysis.consistency_issues.length > 0 && (
                <AnimatedCard>
                  <h3 className="text-lg font-semibold mb-3 text-gray-900">
                    Critical Issues ({analysis.consistency_issues.length})
                  </h3>
                  <div className="space-y-3">
                    {analysis.consistency_issues.slice(0, 3).map((issue) => (
                      <div key={issue.id} className="border-l-4 border-red-500 pl-4 py-2 bg-red-50 rounded-r">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <span className="font-medium text-red-800 capitalize">{issue.type}</span>
                            <p className="text-sm text-gray-700 mt-1">{issue.description}</p>
                            {issue.recommended_resolution && (
                              <p className="text-xs text-gray-600 mt-2">
                                <strong>Resolution:</strong> {issue.recommended_resolution}
                              </p>
                            )}
                          </div>
                          <span className={`ml-4 px-2 py-1 text-xs font-medium rounded border ${getSeverityColor(issue.severity)}`}>
                            {issue.severity.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </AnimatedCard>
              )}
            </div>
          )}

          {/* Requirements Tab */}
          {activeTab === 'requirements' && (
            <div className="space-y-4">
              {Object.entries(requirementsByCategory).map(([category, reqs], catIndex) => (
                <AnimatedCard key={category} delay={catIndex * 0.1}>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 capitalize">
                    {category.replace('-', ' ')} Requirements ({reqs.length})
                  </h4>
                  <div className="space-y-4">
                    {reqs.map((req, reqIndex) => {
                      const isExpanded = expandedRequirements.has(req.id)
                      return (
                        <motion.div
                          key={req.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (catIndex * 0.1) + (reqIndex * 0.05) }}
                          className="border-l-4 border-blue-500 pl-4 py-3 bg-gray-50 rounded-r"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h5 className="font-semibold text-gray-900">{req.title}</h5>
                                {req.complexity && (
                                  <span className="text-xs px-2 py-0.5 bg-gray-200 text-gray-700 rounded">
                                    {req.complexity.toUpperCase()} Complexity
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-700 mb-2">{req.description}</p>
                              
                              {isExpanded && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="mt-3 space-y-3 text-sm"
                                >
                                  {req.business_value && (
                                    <div>
                                      <strong className="text-gray-900">Business Value:</strong>
                                      <p className="text-gray-700 mt-1">{req.business_value}</p>
                                    </div>
                                  )}
                                  {req.acceptance_criteria && req.acceptance_criteria.length > 0 && (
                                    <div>
                                      <strong className="text-gray-900">Acceptance Criteria:</strong>
                                      <ul className="list-disc list-inside mt-1 text-gray-700">
                                        {req.acceptance_criteria.map((criteria, idx) => (
                                          <li key={idx}>{criteria}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {req.stakeholders && req.stakeholders.length > 0 && (
                                    <div>
                                      <strong className="text-gray-900">Stakeholders:</strong>
                                      <p className="text-gray-700 mt-1">{req.stakeholders.join(', ')}</p>
                                    </div>
                                  )}
                                  {req.dependencies && req.dependencies.length > 0 && (
                                    <div>
                                      <strong className="text-gray-900">Dependencies:</strong>
                                      <p className="text-gray-700 mt-1">{req.dependencies.join(', ')}</p>
                                    </div>
                                  )}
                                  {req.metrics && req.metrics.length > 0 && (
                                    <div>
                                      <strong className="text-gray-900">Success Metrics:</strong>
                                      <ul className="list-disc list-inside mt-1 text-gray-700">
                                        {req.metrics.map((metric, idx) => (
                                          <li key={idx}>{metric}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {req.test_scenarios && req.test_scenarios.length > 0 && (
                                    <div>
                                      <strong className="text-gray-900">Test Scenarios:</strong>
                                      <ul className="list-disc list-inside mt-1 text-gray-700">
                                        {req.test_scenarios.map((scenario, idx) => (
                                          <li key={idx}>{scenario}</li>
                                        ))}
                                      </ul>
                                    </div>
                                  )}
                                  {req.estimated_effort && (
                                    <div>
                                      <strong className="text-gray-900">Estimated Effort:</strong>
                                      <p className="text-gray-700 mt-1">{req.estimated_effort}</p>
                                    </div>
                                  )}
                                </motion.div>
                              )}
                            </div>
                            <div className="flex flex-col items-end space-y-2 ml-4">
                              <motion.span
                                className={`px-2 py-1 text-xs font-medium rounded border ${getPriorityColor(req.priority)}`}
                                whileHover={{ scale: 1.1 }}
                              >
                                {req.priority.toUpperCase()}
                              </motion.span>
                              <AnimatedButton
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleRequirement(req.id)}
                              >
                                {isExpanded ? 'Less' : 'Details'}
                              </AnimatedButton>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Stakeholders Tab */}
          {activeTab === 'stakeholders' && analysis.stakeholders && analysis.stakeholders.length > 0 && (
            <div className="space-y-4">
              {analysis.stakeholders.map((stakeholder, index) => (
                <AnimatedCard key={stakeholder.id} delay={index * 0.1}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900">{stakeholder.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{stakeholder.role}</p>
                      {stakeholder.responsibilities.length > 0 && (
                        <div className="mt-3">
                          <strong className="text-gray-900 text-sm">Responsibilities:</strong>
                          <ul className="list-disc list-inside mt-1 text-sm text-gray-700">
                            {stakeholder.responsibilities.map((resp, idx) => (
                              <li key={idx}>{resp}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {stakeholder.requirements.length > 0 && (
                        <div className="mt-3">
                          <strong className="text-gray-900 text-sm">Owns Requirements:</strong>
                          <p className="text-sm text-gray-700 mt-1">{stakeholder.requirements.join(', ')}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Risks Tab */}
          {activeTab === 'risks' && analysis.risks && analysis.risks.length > 0 && (
            <div className="space-y-4">
              {analysis.risks.map((risk, index) => (
                <AnimatedCard key={risk.id} delay={index * 0.1}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900">{risk.title}</h4>
                      <p className="text-sm text-gray-700 mt-1">{risk.description}</p>
                    </div>
                    <div className="flex flex-col items-end space-y-2 ml-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getRiskColor(risk.probability, risk.impact)}`}>
                        {risk.probability.toUpperCase()} / {risk.impact.toUpperCase()}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded capitalize">
                        {risk.category}
                      </span>
                    </div>
                  </div>
                  {risk.mitigation_strategy && (
                    <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                      <strong className="text-gray-900 text-sm">Mitigation Strategy:</strong>
                      <p className="text-sm text-gray-700 mt-1">{risk.mitigation_strategy}</p>
                    </div>
                  )}
                  {risk.affected_requirements && risk.affected_requirements.length > 0 && (
                    <div className="mt-3">
                      <strong className="text-gray-900 text-sm">Affects Requirements:</strong>
                      <p className="text-sm text-gray-700 mt-1">{risk.affected_requirements.join(', ')}</p>
                    </div>
                  )}
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Compliance Tab */}
          {activeTab === 'compliance' && analysis.compliance_requirements && analysis.compliance_requirements.length > 0 && (
            <div className="space-y-4">
              {analysis.compliance_requirements.map((compliance, index) => (
                <AnimatedCard key={compliance.id} delay={index * 0.1}>
                  <h4 className="text-lg font-semibold text-gray-900">{compliance.standard}</h4>
                  <p className="text-sm text-gray-700 mt-2">{compliance.description}</p>
                  {compliance.verification_method && (
                    <div className="mt-3">
                      <strong className="text-gray-900 text-sm">Verification Method:</strong>
                      <p className="text-sm text-gray-700 mt-1">{compliance.verification_method}</p>
                    </div>
                  )}
                  {compliance.applicable_requirements.length > 0 && (
                    <div className="mt-3">
                      <strong className="text-gray-900 text-sm">Applicable Requirements:</strong>
                      <p className="text-sm text-gray-700 mt-1">{compliance.applicable_requirements.join(', ')}</p>
                    </div>
                  )}
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Integrations Tab */}
          {activeTab === 'integrations' && analysis.integration_points && analysis.integration_points.length > 0 && (
            <div className="space-y-4">
              {analysis.integration_points.map((integration, index) => (
                <AnimatedCard key={integration.id} delay={index * 0.1}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900">{integration.system_name}</h4>
                      <p className="text-sm text-gray-600 mt-1 capitalize">{integration.integration_type}</p>
                      <p className="text-sm text-gray-700 mt-2">{integration.description}</p>
                      {integration.requirements.length > 0 && (
                        <div className="mt-3">
                          <strong className="text-gray-900 text-sm">Related Requirements:</strong>
                          <p className="text-sm text-gray-700 mt-1">{integration.requirements.join(', ')}</p>
                        </div>
                      )}
                    </div>
                    <span className={`ml-4 px-2 py-1 text-xs font-medium rounded border ${
                      integration.criticality === 'high' ? 'bg-red-100 text-red-800 border-red-300' :
                      integration.criticality === 'medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                      'bg-green-100 text-green-800 border-green-300'
                    }`}>
                      {integration.criticality.toUpperCase()}
                    </span>
                  </div>
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Metrics Tab */}
          {activeTab === 'metrics' && analysis.performance_metrics && analysis.performance_metrics.length > 0 && (
            <div className="space-y-4">
              {analysis.performance_metrics.map((metric, index) => (
                <AnimatedCard key={metric.id} delay={index * 0.1}>
                  <h4 className="text-lg font-semibold text-gray-900">{metric.metric_name}</h4>
                  <div className="mt-3 space-y-2">
                    <div>
                      <strong className="text-gray-900 text-sm">Target Value:</strong>
                      <p className="text-sm text-gray-700 mt-1">{metric.target_value}</p>
                    </div>
                    <div>
                      <strong className="text-gray-900 text-sm">Measurement Method:</strong>
                      <p className="text-sm text-gray-700 mt-1">{metric.measurement_method}</p>
                    </div>
                    {metric.related_requirements.length > 0 && (
                      <div>
                        <strong className="text-gray-900 text-sm">Related Requirements:</strong>
                        <p className="text-sm text-gray-700 mt-1">{metric.related_requirements.join(', ')}</p>
                      </div>
                    )}
                  </div>
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Timeline Tab */}
          {activeTab === 'timeline' && analysis.timeline_phases && analysis.timeline_phases.length > 0 && (
            <div className="space-y-4">
              {analysis.timeline_phases.map((phase, index) => (
                <AnimatedCard key={index} delay={index * 0.1}>
                  <h4 className="text-lg font-semibold text-gray-900">{phase.phase}</h4>
                  <p className="text-sm text-gray-700 mt-2">{phase.description}</p>
                  {phase.estimated_duration && (
                    <div className="mt-2">
                      <strong className="text-gray-900 text-sm">Estimated Duration:</strong>
                      <p className="text-sm text-gray-700 mt-1">{phase.estimated_duration}</p>
                    </div>
                  )}
                  {phase.requirements.length > 0 && (
                    <div className="mt-3">
                      <strong className="text-gray-900 text-sm">Requirements:</strong>
                      <p className="text-sm text-gray-700 mt-1">{phase.requirements.join(', ')}</p>
                    </div>
                  )}
                </AnimatedCard>
              ))}
            </div>
          )}

          {/* Resources Tab */}
          {activeTab === 'resources' && analysis.resource_requirements && (
            <AnimatedCard>
              <h3 className="text-xl font-bold mb-4 text-gray-900">Resource Requirements</h3>
              {analysis.resource_requirements.team_roles.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Team Roles Required</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {analysis.resource_requirements.team_roles.map((role, idx) => (
                      <li key={idx}>{role}</li>
                    ))}
                  </ul>
                </div>
              )}
              {analysis.resource_requirements.infrastructure_needs.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Infrastructure Needs</h4>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {analysis.resource_requirements.infrastructure_needs.map((need, idx) => (
                      <li key={idx}>{need}</li>
                    ))}
                  </ul>
                </div>
              )}
              {analysis.resource_requirements.budget_estimate && (
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Budget Estimate</h4>
                  <p className="text-gray-700">{analysis.resource_requirements.budget_estimate}</p>
                </div>
              )}
            </AnimatedCard>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Next Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <h4 className="font-semibold text-gray-900 mb-2">Next Steps</h4>
        <p className="text-sm text-gray-700">
          Based on this comprehensive enterprise analysis, we'll ask you {analysis.missing_info_questions.length} question
          {analysis.missing_info_questions.length !== 1 ? 's' : ''} to clarify missing information
          and resolve any ambiguities found in your BRD.
        </p>
      </motion.div>
    </div>
  )
})
