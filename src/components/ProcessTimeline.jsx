import React, { useState } from 'react';
import { Search, Compass, Layout, Code2, ShieldCheck, Rocket } from 'lucide-react';
import './ProcessTimeline.css';

const processSteps = [
  {
    step: '01',
    phase: 'DISCOVER',
    title: 'Discovery & Requirement Analysis',
    desc: 'We map out your business objectives, target audience, technical specifications, and key performance metrics.',
    icon: Search
  },
  {
    step: '02',
    phase: 'DEFINE',
    title: 'Technical Planning & Architecture',
    desc: 'Creating detailed system architecture diagrams, database schemas, tech stack choices, and sprint timelines.',
    icon: Compass
  },
  {
    step: '03',
    phase: 'DESIGN',
    title: 'Figma UI/UX & Interactive Prototypes',
    desc: 'Crafting responsive user interfaces, design tokens, interactive wireframes, and user experience flows.',
    icon: Layout
  },
  {
    step: '04',
    phase: 'BUILD',
    title: 'Agile Full-Stack Development',
    desc: 'Clean, semantic code implementation using React, Node.js, Laravel, Flutter, and cloud API services.',
    icon: Code2
  },
  {
    step: '05',
    phase: 'REFINE',
    title: 'Testing, Quality Assurance & Security',
    desc: 'Rigorous unit testing, cross-browser responsiveness checks, speed optimization, and vulnerability audits.',
    icon: ShieldCheck
  },
  {
    step: '06',
    phase: 'LAUNCH',
    title: 'Deployment & Continuous Growth',
    desc: 'Smooth CI/CD deployment to cloud servers, post-launch monitoring, performance audits, and scaling support.',
    icon: Rocket
  }
];

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="section-padding process-vertical-section">
      <div className="container">
        <div className="section-header">
          <span className="badge badge-blue">METHODOLOGY</span>
          <h2 className="section-title text-light">FROM IDEA TO SCALABLE PRODUCT</h2>
          <p className="section-subtitle text-muted">
            At Tcongs Infotech, we follow a proven process to transform your ideas into high-performing digital products.
          </p>
        </div>

        {/* Vertical Timeline Layout */}
        <div className="vertical-timeline-wrapper">
          <div className="timeline-spine-line" />

          {processSteps.map((item, index) => {
            const isActive = activeStep === index;
            return (
              <div
                key={item.step}
                className={`timeline-step-row ${isActive ? 'step-row-active' : 'step-row-muted'}`}
                onMouseEnter={() => setActiveStep(index)}
              >
                <div className="step-badge-col">
                  <div className={`step-circle ${isActive ? 'circle-active' : ''}`}>
                    <item.icon size={20} />
                  </div>
                </div>

                <div className="step-content-box" data-cursor="EXPLORE">
                  <span className="step-number">{item.step} // {item.phase}</span>
                  <h3 className="step-title">{item.title}</h3>
                  <p className="step-desc">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
