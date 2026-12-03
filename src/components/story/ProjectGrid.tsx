import { useEffect, useRef, useState, type JSX } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../../data'

export type Project = {
  id: number
  name: string
  image: string
  short: string
  details: string
  stack: string[]
  url?: string
}

export default function ProjectGrid({ limit }: { limit?: number }): JSX.Element {
  const shouldReduceMotion = useReducedMotion()
  const items = (projects as Project[]).slice(0, limit ?? projects.length)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  return (
    <>
      <motion.div
        className="story-project-grid"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: shouldReduceMotion ? 0 : 0.06,
              delayChildren: shouldReduceMotion ? 0 : 0.04
            }
          }
        }}
      >
        {items.map((project) => (
          <motion.article
            key={project.id}
            className="story-project-card"
            variants={{
              hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 18 },
              show: { opacity: 1, y: 0, transition: { duration: shouldReduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] } }
            }}
          >
            <button
              type="button"
              className="story-project-trigger"
              onClick={() => setSelectedProject(project)}
              aria-label={`View details for ${project.name}`}
            >
              <span className="story-project-image-wrap">
                <img src={project.image} alt="" className="story-project-image" />
              </span>
              <span className="story-project-copy-wrap">
                <span className="story-project-title">{project.name}</span>
                <span className="story-project-summary">{project.short}</span>

                <span className="story-project-tags">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={`${project.id}-${tech}`} className="story-project-tag">{tech}</span>
                  ))}
                </span>
              </span>
            </button>

            {project.url ? (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="story-project-link">
                Open Project
              </a>
            ) : null}
          </motion.article>
        ))}
      </motion.div>

      <dialog
        ref={dialogRef}
        className="story-project-dialog"
        aria-labelledby="story-project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close()
          }
        }}
      >
        {selectedProject ? (
          <div className="story-project-dialog-content">
            <button
              type="button"
              className="story-project-dialog-close"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
            >
              <span aria-hidden="true">&times;</span>
            </button>
            <img
              src={selectedProject.image}
              alt={`${selectedProject.name} project preview`}
              className="story-project-dialog-image"
            />
            <div className="story-project-dialog-copy">
              <h2 id="story-project-dialog-title" className="story-project-dialog-title">
                {selectedProject.name}
              </h2>
              <p className="story-project-dialog-details">{selectedProject.details}</p>
              <h3 className="story-project-dialog-stack-title">Built with</h3>
              <div className="story-project-tags">
                {selectedProject.stack.map((tech) => (
                  <span key={`${selectedProject.id}-detail-${tech}`} className="story-project-tag">{tech}</span>
                ))}
              </div>
              {selectedProject.url ? (
                <a
                  href={selectedProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="story-project-link"
                >
                  Open Project
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
