import React, { useState } from 'react'
import { SOSIcons } from './SOSIcons'
import { SOSCard } from './SOSCard'
import FileUpload from './FileUpload'
import './WorkflowModal.css'

function WorkflowModal({ report, currentStep, steps, onClose, onNext, onPrevious }) {
  const [formData, setFormData] = useState({})
  const [attachedFiles, setAttachedFiles] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const currentStepData = steps.find(step => step.id === currentStep)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    
    try {
      // Simuler API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      console.log('Workflow step submitted:', {
        reportId: report.id,
        step: currentStep,
        data: formData,
        attachments: attachedFiles
      })
      
      if (currentStep < 6) {
        onNext()
      } else {
        onClose()
      }
    } catch (error) {
      console.error('Erreur soumission:', error)
    } finally {
      setSubmitting(false)
    }
  }

  const handleFilesChange = (files) => {
    setAttachedFiles(files)
  }

  const renderStepForm = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1Form formData={formData} setFormData={setFormData} />
        )
      case 2:
        return (
          <Step2Form formData={formData} setFormData={setFormData} />
        )
      case 3:
        return (
          <Step3Form formData={formData} setFormData={setFormData} />
        )
      case 4:
        return (
          <Step4Form formData={formData} setFormData={setFormData} />
        )
      case 5:
        return (
          <Step5Form formData={formData} setFormData={setFormData} />
        )
      case 6:
        return (
          <Step6Form formData={formData} setFormData={setFormData} />
        )
      default:
        return null
    }
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container workflow-modal" onClick={(e) => e.stopPropagation()}>
        <SOSCard 
          title={`Étape ${currentStep} - ${currentStepData?.title}`}
          subtitle={`Cas: ${report?.id} • ${report?.enfant} • ${report?.village}`}
          variant="info"
        >
          {/* Progress indicator */}
          <div className="workflow-progress">
            <div className="progress-steps">
              {steps.map((step, index) => (
                <div 
                  key={step.id}
                  className={`progress-step ${step.id <= currentStep ? 'completed' : 'pending'}`}
                >
                  <div className="step-circle">
                    {step.id < currentStep ? (
                      <SOSIcons.Check size={16} />
                    ) : (
                      step.id
                    )}
                  </div>
                  <span className="step-label">{step.id}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step description */}
          <div className="step-description">
            <p>{currentStepData?.description}</p>
            <div className="step-meta">
              <span className="delay-info">⏱️ Délai: {currentStepData?.delay}</span>
              <span className="docs-info">📄 Documents requis: {currentStepData?.documents?.join(', ')}</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="workflow-form">
            {renderStepForm()}

            {/* File upload */}
            <div className="form-section">
              <h4>
                <SOSIcons.Upload size={20} style={{marginRight: '8px'}} />
                Documents requis
              </h4>
              <div className="required-documents">
                {currentStepData?.documents?.map((doc, index) => (
                  <div key={index} className="doc-item">
                    <SOSIcons.File size={16} />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
              <FileUpload 
                onFilesChange={handleFilesChange}
                maxFiles={3}
                maxSizeMB={5}
                acceptedTypes={['application/pdf', 'image/*', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']}
              />
            </div>

            {/* Actions */}
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <SOSIcons.Close size={18} />
                Fermer
              </button>
              
              {currentStep > 1 && (
                <button type="button" className="btn btn-info" onClick={onPrevious}>
                  <SOSIcons.Alert size={18} />
                  Précédent
                </button>
              )}
              
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                <SOSIcons.Check size={18} />
                {submitting ? 'Traitement...' : currentStep < 6 ? 'Étape suivante' : 'Terminer le workflow'}
              </button>
            </div>
          </form>
        </SOSCard>
      </div>
    </div>
  )
}

// Step forms components
function Step1Form({ formData, setFormData }) {
  return (
    <div className="form-section">
      <h4>📋 Fiche Initiale de Signalement</h4>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Date réception signalement</label>
          <input 
            type="date" 
            className="form-input"
            value={formData.dateReception || ''}
            onChange={(e) => setFormData({...formData, dateReception: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label">Heure réception</label>
          <input 
            type="time" 
            className="form-input"
            value={formData.heureReception || ''}
            onChange={(e) => setFormData({...formData, heureReception: e.target.value})}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Rapport DPE envoyé au Directeur et Bureau National</label>
          <textarea
            className="form-textarea"
            value={formData.rapportDPE || ''}
            onChange={(e) => setFormData({...formData, rapportDPE: e.target.value})}
            placeholder="Contenu du rapport DPE..."
            rows={4}
            required
          />
        </div>
      </div>
    </div>
  )
}

function Step2Form({ formData, setFormData }) {
  return (
    <div className="form-section">
      <h4>🔍 Évaluation Complète</h4>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Évaluation psychologique</label>
          <textarea
            className="form-textarea"
            value={formData.evalPsychologique || ''}
            onChange={(e) => setFormData({...formData, evalPsychologique: e.target.value})}
            placeholder="Analyse psychologique détaillée..."
            rows={4}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Évaluation sociale</label>
          <textarea
            className="form-textarea"
            value={formData.evalSociale || ''}
            onChange={(e) => setFormData({...formData, evalSociale: e.target.value})}
            placeholder="Contexte social et familial..."
            rows={4}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Avis médical</label>
          <textarea
            className="form-textarea"
            value={formData.avisMedical || ''}
            onChange={(e) => setFormData({...formData, avisMedical: e.target.value})}
            placeholder="Consultation médicale et recommandations..."
            rows={3}
          />
        </div>
      </div>
    </div>
  )
}

function Step3Form({ formData, setFormData }) {
  return (
    <div className="form-section">
      <h4>📝 Plan d'Action</h4>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Plan d'intervention</label>
          <textarea
            className="form-textarea"
            value={formData.planIntervention || ''}
            onChange={(e) => setFormData({...formData, planIntervention: e.target.value})}
            placeholder="Stratégie d'intervention détaillée..."
            rows={4}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Objectifs à atteindre</label>
          <textarea
            className="form-textarea"
            value={formData.objectifs || ''}
            onChange={(e) => setFormData({...formData, objectifs: e.target.value})}
            placeholder="Objectifs SMART définis..."
            rows={3}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Ressources nécessaires</label>
          <textarea
            className="form-textarea"
            value={formData.ressources || ''}
            onChange={(e) => setFormData({...formData, ressources: e.target.value})}
            placeholder="Ressources humaines, matérielles, financières..."
            rows={3}
          />
        </div>
      </div>
    </div>
  )
}

function Step4Form({ formData, setFormData }) {
  return (
    <div className="form-section">
      <h4>📊 Rapport de Suivi</h4>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Rapport de suivi</label>
          <textarea
            className="form-textarea"
            value={formData.rapportSuivi || ''}
            onChange={(e) => setFormData({...formData, rapportSuivi: e.target.value})}
            placeholder="Évolution du cas depuis le dernier rapport..."
            rows={4}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Progression observée</label>
          <textarea
            className="form-textarea"
            value={formData.progression || ''}
            onChange={(e) => setFormData({...formData, progression: e.target.value})}
            placeholder="Améliorations, difficultés, changements..."
            rows={3}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Ajustements apportés</label>
          <textarea
            className="form-textarea"
            value={formData.ajustements || ''}
            onChange={(e) => setFormData({...formData, ajustements: e.target.value})}
            placeholder="Modifications du plan d'action..."
            rows={3}
          />
        </div>
      </div>
    </div>
  )
}

function Step5Form({ formData, setFormData }) {
  return (
    <div className="form-section">
      <h4>📋 Rapport Final</h4>
      <div className="form-grid">
        <div className="form-group full-width">
          <label className="form-label">Rapport final</label>
          <textarea
            className="form-textarea"
            value={formData.rapportFinal || ''}
            onChange={(e) => setFormData({...formData, rapportFinal: e.target.value})}
            placeholder="Synthèse complète de la prise en charge..."
            rows={4}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Recommandations</label>
          <textarea
            className="form-textarea"
            value={formData.recommandations || ''}
            onChange={(e) => setFormData({...formData, recommandations: e.target.value})}
            placeholder="Recommandations pour l'avenir..."
            rows={3}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Bilan global</label>
          <textarea
            className="form-textarea"
            value={formData.bilan || ''}
            onChange={(e) => setFormData({...formData, bilan: e.target.value})}
            placeholder="Bilan de l'intervention..."
            rows={3}
          />
        </div>
      </div>
    </div>
  )
}

function Step6Form({ formData, setFormData }) {
  return (
    <div className="form-section">
      <h4>✅ Avis de Clôture</h4>
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label">Décision de clôture</label>
          <select 
            className="form-select"
            value={formData.decisionCloture || ''}
            onChange={(e) => setFormData({...formData, decisionCloture: e.target.value})}
            required
          >
            <option value="">Sélectionner...</option>
            <option value="resolu">Cas résolu</option>
            <option value="transfert">Transfert externe</option>
            <option value="abandon">Abandon du suivi</option>
            <option value="autre">Autre</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Date de clôture</label>
          <input 
            type="date" 
            className="form-input"
            value={formData.dateCloture || ''}
            onChange={(e) => setFormData({...formData, dateCloture: e.target.value})}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Validation direction</label>
          <textarea
            className="form-textarea"
            value={formData.validationDirection || ''}
            onChange={(e) => setFormData({...formData, validationDirection: e.target.value})}
            placeholder="Avis de la direction..."
            rows={3}
            required
          />
        </div>
        <div className="form-group full-width">
          <label className="form-label">Notes d'archivage</label>
          <textarea
            className="form-textarea"
            value={formData.notesArchivage || ''}
            onChange={(e) => setFormData({...formData, notesArchivage: e.target.value})}
            placeholder="Informations pour l'archivage..."
            rows={2}
          />
        </div>
      </div>
    </div>
  )
}

export default WorkflowModal
