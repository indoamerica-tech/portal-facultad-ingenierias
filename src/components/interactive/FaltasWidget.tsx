import React, { useId, useRef, useState } from 'react';
import ProcessStepper from './ProcessStepper';
import { Clock } from 'lucide-react';

type CarreraTab = 'industrial' | 'ti' | 'electrica';

const TABS: { id: CarreraTab; label: string }[] = [
  { id: 'industrial', label: 'Ingeniería Industrial (Presencial / Semipresencial)' },
  { id: 'ti', label: 'Tecnologías de la Información (Presencial)' },
  { id: 'electrica', label: 'Ingeniería Eléctrica (Presencial)' },
];

export default function FaltasWidget() {
  const [selectedCarrera, setSelectedCarrera] = useState<CarreraTab>('industrial');
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (idx + 1) % TABS.length;
      setSelectedCarrera(TABS[next].id);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (idx - 1 + TABS.length) % TABS.length;
      setSelectedCarrera(TABS[prev].id);
      tabRefs.current[prev]?.focus();
    }
  };

  const stepsIndustrial = [
    {
      number: 1,
      title: 'Redactar Solicitud',
      badge: 'Estudiante',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Prepara un documento en formato PDF de <strong>dos o más hojas</strong> que contenga la solicitud oficial firmada:</p>
          <ul>
            <li><strong>Primera hoja:</strong> Solicitud general dirigida a la <strong>Psic. Valeria Fiallos</strong> (Coordinadora del Área de Seguimiento Estudiantil) o al <strong>Ing. Hernán Espejo Viñán</strong>, con tus datos personales y firma con <strong>esfero azul</strong>.</li>
            <li><strong>Segunda hoja:</strong> Información académica detallada: proyecto formativo, docente a cargo, fecha y actividades o evaluaciones afectadas por la inasistencia.</li>
          </ul>
          <div className="alert-info-box">
            <Info size={16} />
            <span>El formato oficial consta de dos páginas y debe llenarse completamente sin tachones.</span>
          </div>
        </div>
      ),
    },
    {
      number: 2,
      title: 'Reunir y Validar Respaldos',
      badge: 'Requisito',
      badgeType: 'orange' as const,
      content: (
        <div className="step-details-body">
          <p>Adjunta las evidencias válidas que justifiquen tu inasistencia en un plazo máximo de <strong>72 horas hábiles</strong>:</p>
          <ul>
            <li><strong>Certificado Médico:</strong> Sellado por el médico institucional los sábados de 08:00 a 12:00 en campus, o validado virtualmente enviándolo al <strong>Dr. Juan Galindo</strong> (<strong>juangalindo@uti.edu.ec</strong>).</li>
            <li><strong>Certificado Laboral:</strong> Emitido en hoja membretada de la empresa especificando el horario que impidió tu asistencia.</li>
            <li><strong>Calamidad Doméstica:</strong> Documentación oficial que respalde la situación de fuerza mayor.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 3,
      title: 'Subir al SGA',
      badge: 'SGA',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Genera el trámite digital en el SGA consolidando la solicitud y respaldos en un único PDF:</p>
          <ol className="styled-list">
            <li>Ingresa al <strong>SGA</strong> y abre el módulo <strong>Solicitudes a Secretaría</strong>.</li>
            <li>Haz clic en <strong>Adicionar</strong> y selecciona <strong>Solicitud de justificación de faltas</strong>.</li>
            <li>En comentarios, copia íntegramente el texto de tu solicitud escrita.</li>
            <li><strong>Importante:</strong> Asigna el trámite al <strong>Sr. Christian Palomino</strong>.</li>
            <li>Carga el PDF consolidado y selecciona <strong>Guardar</strong>.</li>
          </ol>
        </div>
      ),
    },
    {
      number: 4,
      title: 'Pagar Trámite',
      badge: '$5.00',
      badgeType: 'success' as const,
      content: (
        <div className="step-details-body">
          <p>Para que secretaría procese tu solicitud, realiza el pago del arancel administrativo:</p>
          <ul>
            <li>El costo reglamentario del trámite es de <strong>$5.00 USD</strong>.</li>
            <li>El pago se habilita en el SGA tras guardar la solicitud y puede realizarse mediante los canales autorizados de la universidad.</li>
            <li>El trámite inicia formalmente una vez registrado el pago.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 5,
      title: 'Resolución',
      badge: '24-48h',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Una vez registrado el pago, la resolución toma de <strong>24 a 48 horas laborables</strong>:</p>
          <ul>
            <li><strong>Favorable:</strong> Recibirás la resolución en tu correo institucional. Verifica que los docentes registren la justificación en el SGA o notifícales adjuntando la resolución.</li>
            <li><strong>No Favorable:</strong> Revisa las observaciones en el SGA; si faltó documentación o validación médica, deberás reiniciar el trámite.</li>
          </ul>
          <div className="alert-info-box">
            <Clock size={16} aria-hidden="true" />
            <span>Si subes el trámite un viernes o fin de semana, el plazo de 24 a 48 horas corre desde el siguiente día hábil.</span>
          </div>
        </div>
      ),
    },
  ];

  const stepsTI = [
    {
      number: 1,
      title: 'Redactar Solicitud',
      badge: 'Estudiante',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Prepara una solicitud en PDF de <strong>dos o más hojas</strong> firmada y dirigida a la coordinación de carrera:</p>
          <ul>
            <li><strong>Ing. Patricio Arellano</strong> / <strong>Ing. Hernán Espejo Viñán</strong> (Coordinación de Tecnologías de la Información).</li>
          </ul>
          <p>Detalla claramente: día, horas exactas, nombres de los docentes, proyectos formativos y actividades académicas a justificar.</p>
        </div>
      ),
    },
    {
      number: 2,
      title: 'Validar Certificados',
      badge: 'Requisito',
      badgeType: 'orange' as const,
      content: (
        <div className="step-details-body">
          <p>Las evidencias médicas deben ser validadas dentro de las <strong>72 horas hábiles</strong> (3 días) posteriores a la inasistencia:</p>
          <ul>
            <li><strong>Presencial:</strong> En el departamento médico del campus los sábados de 08:00 a 12:00.</li>
            <li><strong>Virtual:</strong> Envía el certificado médico al <strong>Dr. Juan Galindo</strong> (<strong>juangalindo@uti.edu.ec</strong>) solicitando la validación oficial.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 3,
      title: 'Crear Trámite en el SGA',
      badge: 'SGA',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Consolida la solicitud firmada y todos los respaldos en un único archivo PDF y súbelo al SGA:</p>
          <ol className="styled-list">
            <li>Accede al <strong>SGA</strong> e ingresa a <strong>Solicitudes a Secretaría</strong>.</li>
            <li>Selecciona <strong>Adicionar</strong> y elige <strong>Solicitud de justificación de faltas</strong>.</li>
            <li>Completa todos los campos obligatorios.</li>
            <li><strong>Importante:</strong> Asigna el trámite al <strong>Sr. Christian Palomino</strong>.</li>
            <li>Carga el PDF consolidado y pulsa <strong>Guardar</strong>.</li>
          </ol>
        </div>
      ),
    },
    {
      number: 4,
      title: 'Pago del Trámite',
      badge: '$5.00',
      badgeType: 'success' as const,
      content: (
        <div className="step-details-body">
          <p>Cancela la tasa administrativa correspondiente:</p>
          <ul>
            <li>El costo reglamentario del trámite es de <strong>$5.00 USD</strong>.</li>
            <li>Realiza el pago en los canales autorizados del SGA para activar la revisión.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 5,
      title: 'Resolución y Notificación',
      badge: '24-48h',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>La resolución se emite entre <strong>24 y 48 horas laborables</strong>:</p>
          <ul>
            <li><strong>Favorable:</strong> Envía un correo formal a cada docente del proyecto formativo solicitando el registro de la justificación en el SGA, con copia obligatoria a <strong>hernanespejo@uti.edu.ec</strong>.</li>
            <li><strong>No Favorable:</strong> Revisa las observaciones en el SGA; ante falta de respaldos válidos deberá ingresarse un nuevo trámite.</li>
          </ul>
        </div>
      ),
    },
  ];

  const stepsElectrica = [
    {
      number: 1,
      title: 'Redactar Solicitud',
      badge: 'Estudiante',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Elabora una solicitud formal en formato PDF de <strong>dos o más hojas</strong> dirigida a la <strong>Coordinación de Ingeniería Eléctrica (Campus Quito)</strong>:</p>
          <ul>
            <li><strong>Primera hoja:</strong> Datos personales, nivel, paralelo, motivo de la inasistencia y firma del estudiante.</li>
            <li><strong>Segunda hoja:</strong> Detalle de asignaturas/proyectos formativos, docentes y prácticas de laboratorio o evaluaciones que requieren reprogramación.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 2,
      title: 'Validar Certificados',
      badge: 'Requisito',
      badgeType: 'orange' as const,
      content: (
        <div className="step-details-body">
          <p>Adjunta los respaldos oficiales dentro del plazo reglamentario de <strong>72 horas hábiles</strong>:</p>
          <ul>
            <li><strong>Certificado Médico:</strong> Validado en campus los sábados (08:00 a 12:00) o por correo con el <strong>Dr. Juan Galindo</strong> (<strong>juangalindo@uti.edu.ec</strong>).</li>
            <li><strong>Certificado Laboral o Calamidad Doméstica:</strong> Documento membretado o evidencia oficial de fuerza mayor.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 3,
      title: 'Ingresar Trámite en el SGA',
      badge: 'SGA',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>Sube el PDF consolidado en el Sistema de Gestión Académica (SGA):</p>
          <ol className="styled-list">
            <li>Ingresa al módulo <strong>Solicitudes a Secretaría</strong> del SGA.</li>
            <li>Haz clic en <strong>Adicionar</strong> y elige <strong>Solicitud de justificación de faltas</strong>.</li>
            <li>Asigna la solicitud al <strong>Sr. Christian Palomino</strong> y adjunta el PDF único con todos los respaldos.</li>
          </ol>
        </div>
      ),
    },
    {
      number: 4,
      title: 'Pago del Arancel',
      badge: '$5.00',
      badgeType: 'success' as const,
      content: (
        <div className="step-details-body">
          <p>Realiza el pago de la tasa administrativa habilitada en el SGA:</p>
          <ul>
            <li>El valor del trámite es de <strong>$5.00 USD</strong>.</li>
            <li>Una vez registrado el pago, secretaría procesa la solicitud en el plazo reglamentario.</li>
          </ul>
        </div>
      ),
    },
    {
      number: 5,
      title: 'Resolución y Registro',
      badge: '24-48h',
      badgeType: 'purple' as const,
      content: (
        <div className="step-details-body">
          <p>En <strong>24 a 48 horas laborables</strong> recibirás la notificación oficial en tu correo institucional:</p>
          <ul>
            <li><strong>Favorable:</strong> Remite la resolución aprobada a tus docentes para el registro de asistencia y reprogramación de evaluaciones o laboratorios.</li>
            <li><strong>Dudas o soporte:</strong> Escribe a <strong>ingenierias@uti.edu.ec</strong> indicando tu número de trámite del SGA.</li>
          </ul>
        </div>
      ),
    },
  ];

  const activeSteps =
    selectedCarrera === 'industrial'
      ? stepsIndustrial
      : selectedCarrera === 'ti'
        ? stepsTI
        : stepsElectrica;

  return (
    <div className="faltas-container">
      <div className="carrera-selector" role="tablist" aria-label="Seleccionar carrera para justificación de faltas">
        {TABS.map((tab, idx) => {
          const isSelected = selectedCarrera === tab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${uid}-carrera-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`${uid}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setSelectedCarrera(tab.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`carrera-tab-btn ${isSelected ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        id={`${uid}-panel-${selectedCarrera}`}
        role="tabpanel"
        aria-labelledby={`${uid}-carrera-${selectedCarrera}`}
        className="stepper-wrapper-card"
      >
        <ProcessStepper
          key={selectedCarrera}
          steps={activeSteps}
          label={`Pasos de justificación de faltas para ${TABS.find((t) => t.id === selectedCarrera)?.label}`}
        />
      </div>

      <style>{`
        .faltas-container {
          width: 100%;
        }

        .carrera-selector {
          display: flex;
          flex-wrap: wrap;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 6px;
          margin-bottom: var(--space-8);
          gap: 6px;
        }

        .carrera-tab-btn {
          flex: 1 1 220px;
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-secondary);
          padding: var(--space-3) var(--space-4);
          border-radius: var(--radius-md);
          font-weight: 600;
          font-size: var(--text-sm);
          cursor: pointer;
          transition: all var(--transition-base);
          text-align: center;
        }

        .carrera-tab-btn:hover {
          color: var(--text-primary);
        }

        .carrera-tab-btn.active {
          background: var(--bg-secondary);
          color: var(--accent-text, #9a3412);
          border-color: var(--border-color);
          box-shadow: var(--shadow-sm);
        }

        .stepper-wrapper-card {
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .alert-info-box {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          background: var(--color-purple-50);
          border-left: 4px solid var(--color-purple-500);
          color: var(--color-purple-900);
          padding: var(--space-3) var(--space-4);
          border-radius: var(--radius-md);
          margin-top: var(--space-4);
          font-size: var(--text-sm);
        }

        [data-theme='dark'] .alert-info-box {
          background: rgba(90, 58, 140, 0.16);
          color: var(--color-purple-200);
        }

        .styled-list {
          padding-left: var(--space-6);
          margin-top: var(--space-3);
        }

        .styled-list li {
          margin-bottom: var(--space-2);
          position: relative;
        }
      `}</style>
    </div>
  );
}

function Info({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </svg>
  );
}
