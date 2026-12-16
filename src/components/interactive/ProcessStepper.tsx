import React, { useId, useRef, useState } from 'react';
import { CheckCircle2, ChevronRight } from 'lucide-react';

interface Step {
  number: number;
  title: string;
  badge?: string;
  badgeType?: 'purple' | 'orange' | 'success';
  content: React.ReactNode;
}

interface ProcessStepperProps {
  steps: Step[];
  label?: string;
}

export default function ProcessStepper({
  steps,
  label = 'Pasos del trámite',
}: ProcessStepperProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selectStep = (index: number, focusTab = false) => {
    setActiveStep(index);
    const chosen = steps[index];
    if (chosen) {
      setAnnouncement(`Paso ${chosen.number} de ${steps.length}: ${chosen.title}`);
    }
    if (focusTab) {
      tabRefs.current[index]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      selectStep((index + 1) % steps.length, true);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      selectStep((index - 1 + steps.length) % steps.length, true);
    } else if (e.key === 'Home') {
      e.preventDefault();
      selectStep(0, true);
    } else if (e.key === 'End') {
      e.preventDefault();
      selectStep(steps.length - 1, true);
    }
  };

  const current = steps[activeStep] ?? steps[0];

  return (
    <div className="stepper-widget">
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      {/* Lista de pasos accesible (patrón WAI-ARIA Tabs) */}
      <div className="stepper-nav" role="tablist" aria-label={label} aria-orientation="vertical">
        {steps.map((step, index) => {
          const isActive = index === activeStep;
          const isCompleted = index < activeStep;
          const tabId = `${uid}-tab-${index}`;
          const panelId = `${uid}-panel-${index}`;
          return (
            <button
              key={step.number}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectStep(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`stepper-nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
            >
              <div className="stepper-indicator" aria-hidden="true">
                {isCompleted ? (
                  <CheckCircle2 size={20} className="indicator-icon-completed" />
                ) : (
                  <span>{step.number}</span>
                )}
              </div>
              <div className="stepper-nav-text">
                <span className="stepper-nav-title">
                  Paso {step.number}: {step.title}
                </span>
                {step.badge && (
                  <span className={`stepper-nav-badge badge-${step.badgeType || 'purple'}`}>
                    {step.badge}
                  </span>
                )}
              </div>
              <ChevronRight size={18} className="stepper-nav-arrow" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Panel de contenido del paso activo */}
      <div
        id={`${uid}-panel-${activeStep}`}
        role="tabpanel"
        aria-labelledby={`${uid}-tab-${activeStep}`}
        tabIndex={0}
        className="stepper-content-box"
      >
        <div key={activeStep} className="stepper-details-panel">
          <div className="stepper-details-header">
            <span className="stepper-details-step-num">
              Paso {current.number} de {steps.length}
            </span>
            <h3>{current.title}</h3>
          </div>
          <div className="stepper-details-body">{current.content}</div>
        </div>
      </div>

      <style>{`
        .stepper-widget {
          display: grid;
          grid-template-columns: 1fr;
          gap: var(--space-6);
          width: 100%;
        }

        @media (min-width: 992px) {
          .stepper-widget {
            grid-template-columns: 1fr 1.8fr;
            gap: var(--space-8);
          }
        }

        .stepper-nav {
          display: flex;
          flex-direction: column;
          gap: var(--space-3);
        }

        .stepper-nav-item {
          display: flex;
          align-items: center;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: var(--space-4);
          cursor: pointer;
          text-align: left;
          width: 100%;
          transition: all var(--transition-base);
          position: relative;
        }

        .stepper-nav-item:hover {
          border-color: var(--color-orange-400);
          transform: translateX(4px);
        }

        .stepper-nav-item.active {
          border-color: var(--color-purple-500);
          background: var(--bg-tertiary);
          box-shadow: var(--shadow-md);
        }

        [data-theme='dark'] .stepper-nav-item.active {
          background: rgba(90, 58, 140, 0.1);
        }

        .stepper-indicator {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--border-color);
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: var(--text-sm);
          margin-right: var(--space-4);
          transition: all var(--transition-base);
          flex-shrink: 0;
        }

        .stepper-nav-item.active .stepper-indicator {
          background: var(--color-purple-600, #5a3a8c);
          color: white;
        }

        .stepper-nav-item.completed .stepper-indicator {
          background: #15803d;
          color: white;
        }

        .indicator-icon-completed {
          color: white;
        }

        .stepper-nav-text {
          display: flex;
          flex-direction: column;
          flex-grow: 1;
        }

        .stepper-nav-title {
          font-weight: 600;
          font-size: var(--text-sm);
          color: var(--text-primary);
        }

        .stepper-nav-badge {
          display: inline-block;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          padding: 2px 6px;
          border-radius: var(--radius-sm);
          width: fit-content;
          margin-top: 4px;
        }

        .badge-purple {
          background: var(--color-purple-100);
          color: var(--color-purple-800, #3b1f6e);
        }
        [data-theme='dark'] .badge-purple {
          background: rgba(90, 58, 140, 0.28);
          color: var(--color-purple-200);
        }

        .badge-orange {
          background: var(--color-orange-100);
          color: #9a3412;
        }
        [data-theme='dark'] .badge-orange {
          background: rgba(232, 97, 26, 0.25);
          color: #fdba74;
        }

        .badge-success {
          background: rgba(21, 128, 61, 0.14);
          color: #166534;
        }
        [data-theme='dark'] .badge-success {
          background: rgba(34, 197, 94, 0.2);
          color: #86efac;
        }

        .stepper-nav-arrow {
          color: var(--text-secondary);
          opacity: 0;
          transform: translateX(-5px);
          transition: all var(--transition-base);
        }

        .stepper-nav-item.active .stepper-nav-arrow {
          opacity: 1;
          transform: translateX(0);
          color: var(--color-purple-600, #5a3a8c);
        }

        .stepper-content-box {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          padding: var(--space-8);
          box-shadow: var(--shadow-sm);
          min-height: 300px;
          position: relative;
          overflow: hidden;
        }

        .stepper-details-panel {
          animation: fadeSlideIn 0.25s ease-out forwards;
        }

        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .stepper-details-header {
          border-bottom: 1px solid var(--border-color);
          padding-bottom: var(--space-4);
          margin-bottom: var(--space-6);
        }

        .stepper-details-step-num {
          font-size: var(--text-xs);
          font-weight: 700;
          text-transform: uppercase;
          color: var(--accent-text, #9a3412);
          letter-spacing: 0.1em;
        }

        .stepper-details-header h3 {
          margin: 4px 0 0 0;
          font-size: var(--text-xl);
        }

        .stepper-details-body {
          color: var(--text-secondary);
          line-height: var(--leading-relaxed);
        }

        .stepper-details-body p {
          margin-bottom: var(--space-4);
        }

        .stepper-details-body ul {
          list-style-type: disc;
          padding-left: var(--space-6);
          margin-bottom: var(--space-6);
        }

        .stepper-details-body li {
          margin-bottom: var(--space-2);
        }
      `}</style>
    </div>
  );
}
