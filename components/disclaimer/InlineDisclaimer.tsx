import React from 'react'

/**
 * InlineDisclaimer: Placed directly below every calculator result.
 * Edit disclaimer text here to update it sitewide.
 */
export function InlineDisclaimer() {
  return (
    <p className="text-xs text-ink-500 leading-relaxed border-t border-ink-200 pt-3 mt-4">
      <strong className="font-medium text-ink-600">Disclaimer:</strong>{' '}
      These calculations are estimates based on the inputs provided and general assumptions. They are
      for informational purposes only and should not be considered financial, legal, or professional
      advice. Always consult a qualified professional before making financial decisions.
    </p>
  )
}
