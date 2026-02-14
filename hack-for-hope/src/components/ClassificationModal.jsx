import React, { useState } from 'react'
import { SOSIcons } from './SOSIcons'
import { SOSCard } from './SOSCard'
import './ClassificationModal.css'

function ClassificationModal({ report, onSubmit, onClose }) {
  const [classification, setClassification] = useState('')
  const [rapport, setRapport] = useState('')
  const [recommendations, setRecommendations] = useState('')
  const [urgence, setUrgence] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!classification || !rapport) {
      alert('Veuillez remplir tous les champs obligatoires')
      return
    }

    setSubmitting(true)
    
    try {
      await onSubmit({
        reportId: report.id,
        classification,
        rapport,
        recommendations,
        urgence,
        timestamp: new Date().toISOString()
      })
    } catch (error) {
      console.error('Erreur soumission:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const getClassificationColor = (type) => {
    switch (type) {
      case 'sauvegarde': return '#4ECDC4'
      case 'prise-en-charge': return '#00abec'
      case 'faux-alerte': return '#FFB347'
      default: return '#de5a6c'
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <SOSCard 
          title={`Classification du signalement ${report?.id}`}
          subtitle={`Enfant: ${report?.enfant} • Village: ${report?.village}`}
          variant="urgent"
        >
          <form onSubmit={handleSubmit} className="classification-form">
            {/* Informations du signalement */}
            <div className="report-summary">
              <h4>Résumé du signalement</h4>
              <div className="summary-grid">
                <div className="summary-item">
                  <label>Type:</label>
                  <span>{report?.type}</span>
                </div>
                <div className="summary-item">
                  <label>Priorité:</label>
                  <span className={`sos-badge sos-badge-${report?.priorite?.toLowerCase()}`}>
                    {report?.priorite}
                  </span>
                </div>
                <div className="summary-item full-width">
                  <label>Description:</label>
                  <p>{report?.description}</p>
                </div>
              </div>
            </div>

            {/* Classification */}
            <div className="form-section">
              <h4>
                <SOSIcons.Alert size={20} style={{marginRight: '8px'}} />
                Classification du cas *
              </h4>
              <div className="classification-options">
                {[
                  { value: 'sauvegarde', label: 'Sauvegarde de l\'enfant', desc: 'Risque immédiat nécessitant une protection' },
                  { value: 'prise-en-charge', label: 'Prise en charge psychosociale', desc: 'Accompagnement et suivi nécessaires' },
                  { value: 'faux-alerte', label: 'Fausse alerte', desc: 'Pas de risque avéré' }
                ].map(option => (
                  <label 
                    key={option.value}
                    className={`classification-option ${classification === option.value ? 'selected' : ''}`}
                    style={{borderColor: getClassificationColor(option.value)}}
                  >
                    <input
                      type="radio"
                      name="classification"
                      value={option.value}
                      checked={classification === option.value}
                      onChange={(e) => setClassification(e.target.value)}
                      required
                    />
                    <div className="option-content">
                      <div className="option-title" style={{color: getClassificationColor(option.value)}}>
                        {option.label}
                      </div>
                      <div className="option-desc">{option.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Niveau d'urgence */}
            <div className="form-section">
              <h4>
                <SOSIcons.Heart size={20} style={{marginRight: '8px'}} />
                Niveau d'urgence requis
              </h4>
              <select 
                className="form-select"
                value={urgence}
                onChange={(e) => setUrgence(e.target.value)}
              >
                <option value="">Sélectionner...</option>
                <option value="immediate">🔴 Intervention immédiate</option>
                <option value="urgence">🟠 Dans les 24h</option>
                <option value="rapide">🟡 Dans la semaine</option>
                <option value="normal">🟢 Suivi normal</option>
              </select>
            </div>

            {/* Rapport confidentiel */}
            <div className="form-section">
              <h4>
                <SOSIcons.Document size={20} style={{marginRight: '8px'}} />
                Rapport confidentiel *
              </h4>
              <textarea
                className="form-textarea"
                value={rapport}
                onChange={(e) => setRapport(e.target.value)}
                placeholder="Analyse détaillée du cas, observations, contexte familial..."
                rows={6}
                required
              />
            </div>

            {/* Recommandations */}
            <div className="form-section">
              <h4>
                <SOSIcons.Check size={20} style={{marginRight: '8px'}} />
                Recommandations
              </h4>
              <textarea
                className="form-textarea"
                value={recommendations}
                onChange={(e) => setRecommendations(e.target.value)}
                placeholder="Actions recommandées, suivi proposé, ressources nécessaires..."
                rows={4}
              />
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <SOSIcons.Close size={18} />
                Annuler
              </button>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <SOSIcons.Check size={18} />
                {submitting ? 'Traitement...' : 'Valider la classification'}
              </button>
            </div>
          </form>
        </SOSCard>
      </div>
    </div>
  )
}

export default ClassificationModal
