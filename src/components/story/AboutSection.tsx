import { type JSX } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import selfie2 from '../../images/selfie2.png'
import awsCertBadge from '../../images/cert.png'
import awsIcon from '../../images/stack icons/aws.webp'
import cssIcon from '../../images/stack icons/css.png'
import githubIcon from '../../images/stack icons/github.webp'
import googleCloudIcon from '../../images/stack icons/googlecloud.png'
import htmlIcon from '../../images/stack icons/html.png'
import javascriptIcon from '../../images/stack icons/javascript.webp'
import llmIcon from '../../images/stack icons/llm.png'
import nodeIcon from '../../images/stack icons/node.webp'
import pythonIcon from '../../images/stack icons/python.webp'
import reactIcon from '../../images/stack icons/React.webp'
import tailwindIcon from '../../images/stack icons/tailwind.webp'
import typescriptIcon from '../../images/stack icons/typescript.png'

const skills = [
  { label: 'JavaScript', icon: javascriptIcon },
  { label: 'TypeScript', icon: typescriptIcon },
  { label: 'React', icon: reactIcon },
  { label: 'Node.js', icon: nodeIcon },
  { label: 'AWS', icon: awsIcon },
  { label: 'LLMs', icon: llmIcon },
  { label: 'CSS', icon: cssIcon },
  { label: 'Tailwind CSS', icon: tailwindIcon },
  { label: 'HTML', icon: htmlIcon },
  { label: 'Google Cloud', icon: googleCloudIcon },
  { label: 'Git', icon: githubIcon },
  { label: 'Python', icon: pythonIcon }
] as const

export default function AboutSection(): JSX.Element {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      id="about"
      className="story-section story-section-about"
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="story-section-surface story-section-inner">
        <div className="story-about-layout">
          <div className="story-about-media">
            <img src={selfie2} alt="Mitchell Vieira" className="story-about-avatar" />
          </div>

          <div className="story-about-copy">
            <SectionHeading
              eyebrow="About Me"
              title="A little about myself"
              copy="My name is Mitchell Vieira, I'm a web developer building clear UX, strong structure, and projects that feel intentional from the first interaction."
            />

            <div className="story-about-text">
              <p>
                I’m based just outside the GTA and have spent the last few years building projects, learning new tools, and sharpening the craft of turning ideas into polished interfaces.
              </p>
              <p>
                My background mixes commerce, customer-facing work, and self-directed development, which shapes how I think about users, clarity, and product flow.
              </p>
            </div>

            <a
              className="story-cert-card"
              href="https://www.credly.com/badges/c7075efa-6acd-4c42-b02b-561fc1222a8f/public_url"
              target="_blank"
              rel="noreferrer"
              aria-label="Verify AWS Certified Developer – Associate on Credly"
            >
              <img
                src={awsCertBadge}
                alt="AWS Certified Developer – Associate badge"
                className="story-cert-badge"
              />
              <span className="story-cert-copy">
                <span className="story-cert-eyebrow">Certification</span>
                <span className="story-cert-title">AWS Certified Developer – Associate</span>
                <span className="story-cert-meta">Amazon Web Services · DVA-C02</span>
                <span className="story-cert-link">Verify on Credly →</span>
              </span>
            </a>
          </div>
        </div>

      </div>

      <div className="story-tech-panel">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I reach for"
          copy="Small summary of the tools and technologies I frequently use."
          align="center"
        />

        <div className="story-tech-grid">
          {skills.map((skill) => (
            <div key={skill.label} className="story-tech-card">
              <span className="story-tech-icon-slot" aria-hidden="true">
                <img src={skill.icon} alt="" aria-hidden="true" className="story-tech-icon-image" />
              </span>
              <span className="story-tech-chip">{skill.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
