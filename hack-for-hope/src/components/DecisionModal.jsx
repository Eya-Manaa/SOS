import React, { useState } from 'react'
import { SOSIcons } from './SOSIcons'
import { SOSCard } from './SOSCard'
import './DecisionModal.css'

function DecisionModal({ decision, onSubmit, onClose }) {
  const [decisionType, setDecisionType] = useState('')
  const [motivation, setMotivation] = useState('')
  const [conditions, setConditions] = useState('')
  const [delai, setDelai] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!decisionType || !motivation) {
      alert('Veuillez remplir tous les champs obligatoires')
      return
    }

    setSubmitting(true)
    
    try {
      await onSubmit({
        decisionId: decision.id,
        type: decisionType,
        motivation,
        conditions,
        delai,
        decidedBy: 'Directeur', // Would come from auth context
        decidedAt: new Date().toISOString()
      })
    } catch (error) {
      console.error('Erreur soumission:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const getDecisionColor = (type) => {
    switch (type) {
      case 'prise-en-charge': return '#4ECDC4'
      case 'sanction': return '#de5a6c'
      case 'suivi': return '#00abec'
      case 'transfert': return '#FFB347'
      case 'cloture': return '#1c325d'
      default: return '#7B97AC'
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container decision-modal" onClick={(e) => e.stopPropagation()}>
        <SOSCard 
          title={`Prise de décision - ${decision?.id}`}
          subtitle={`${decision?.title} • Demandé par: ${decision?.requester}`}
          variant="urgent"
        >
          <form onSubmit={handleSubmit} className="decision-form">
            
            {/* Contexte de la décision */}
            <div className="decision-context">
              <h4>
                <SOSIcons.Alert size={20} style={{marginRight: '8px'}} />
                Contexte de la décision
              </h4>
              <div className="context-grid">
                <div className="context-item">
                  <label>Type de demande:</label>
                  <span>{decision?.type}</span>
                </div>
                <div className="context-item">
                  <label>Priorité:</label>
                  <span className={`sos-badge sos-badge-${decision?.priority?.toLowerCase()}`}>
                    {decision?.priority}
                  </span>
                </div>
                <div className="context-item">
                  <label>Date demande:</label>
                  <span>{new Date().toLocaleDateString('fr-FR')}</span>
                </div>
              </div>
            </div>

            {/* Type de décision */}
            <div className="form-section">
              <h4>
                <SOSIcons.Check size={20} style={{marginRight: '8px'}} />
                Type de décision *
              </h4>
              <div className="decision-options">
                {[
                  { value: 'prise-en-charge', label: 'Prise en charge', desc: 'Accepter la prise en charge du cas' },
                  { value: 'sanction', label: 'Sanction', desc: 'Appliquer une mesure disciplinaire' },
                  { value: 'suivi', label: 'Suivi renforcé', desc: 'Mettre en place un suivi accru' },
                  { value: 'transfert', label: 'Transfert', desc: 'Transférer vers une autre structure' },
                  { value: 'cloture', label: 'Clôture', desc: 'Clôturer le dossier' }
                ].map(option => (
                  <label 
                    key={option.value}
                    className={`decision-option ${decisionType === option.value ? 'selected' : ''}`}
                    style={{borderColor: getDecisionColor(option.value)}}
                  >
                    <input
                      type="radio"
                      name="decisionType"
                      value={option.value}
                      checked={decisionType === option.value}
                      onChange={(e) => setDecisionType(e.target.value)}
                      required
                    />
                    <div className="option-content">
                      <div className="option-title" style={{color: getDecisionColor(option.value)}}>
                        {option.label}
                      </div>
                      <div className="option-desc">{option.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Motivation */}
            <div className="form-section">
              <h4>
                <SOSIcons.Document size={20} style={{marginRight: '8px'}} />
                Motivation de la décision *
              </h4>
              <textarea
                className="form-textarea"
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                placeholder="Expliquer les raisons de cette décision, contexte, éléments pris en compte..."
                rows={5}
                required
              />
            </div>

            {/* Conditions */}
            <div className="form-section">
              <h4>
                <SOSIcons.Alert size={20} style={{marginRight: '8px'}} />
                Conditions et modalités
              </h4>
              <textarea
                className="form-textarea"
                value={conditions}
                onChange={(e) => setConditions(e.target.value)}
                placeholder="Conditions d'application, modalités pratiques, ressources nécessaires..."
                rows={4}
              />
            </div>

            {/* Délai */}
            <div className="form-section">
              <h4>
                <SOSIcons.Notification size={20} style={{marginRight: '8px'}} />
                Délai d'application
              </h4>
              <select 
                className="form-select"
                value={delai}
                onChange={(e) => setDelai(e.target.value)}
              >
                <option value="">Sélectionner...</option>
                <option value="immediat">Immédiat</option>
                <option value="24h">Dans 24h</option>
                <option value="48h">Dans 48h</option>
                <option value="1semaine">Dans la semaine</option>
                <option value="2semaines">Dans 2 semaines</option>
                <option value="1mois">Dans 1 mois</option>
                <option value="autre">Autre (préciser)</option>
              </select>
              {delai === 'autre' && (
                <input
                  type="text"
                  className="form-input"
                  placeholder="Préciser le délai"
                  style={{marginTop: '0.5rem'}}
                />
              )}
            </div>

            {/* Validation finale */}
            <div className="validation-section">
              <h4>
                <SOSIcons.Shield size={20} style={{marginRight: '8px'}} />
                Validation finale
              </h4>
              <div className="validation-checkbox">
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>Je certifie avoir pris connaissance de tous les éléments du dossier</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>Je confirme que cette décision est conforme aux procédures SOS</span>
                </label>
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>J'assume l'entière responsabilité de cette décision</span>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <SOSIcons.Close size={18} />
                Annuler
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <SOSIcons.Check size={18} />
                {submitting ? 'Traitement...' : 'Valider la décision'}
              </button>
            </div>
          </form>
        </SOSCard>
      </div>
    </div>
  )
}

export default DecisionModal
