import { useState } from 'react'
import { Link } from 'react-router-dom'

const units = [
  [
    'Getting started with the web',
    'Week 1',
    [
      'How the internet works',
      'Websites, browsers, and servers',
      'Your tools and learning setup'
    ]
  ],
  [
    'HTML: structure your ideas',
    'Week 2',
    [
      'HTML document structure',
      'Text, links, and images',
      'Forms and semantic elements'
    ]
  ],
  [
    'CSS: bring it to life',
    'Weeks 3–4',
    [
      'Selectors and the box model',
      'Colours, typography, and spacing',
      'Flexbox, Grid, and responsive layouts'
    ]
  ],
  [
    'JavaScript: add interaction',
    'Week 5',
    [
      'Variables, functions, and conditions',
      'DOM and browser events',
      'Build an interactive component'
    ]
  ],
  [
    'Your first portfolio project',
    'Week 6',
    [
      'Plan your project',
      'Build and refine your website',
      'Present your work'
    ]
  ]
]

export default function Syllabus() {
  const [open, setOpen] = useState(0)

  return (
    <section className="syllabus">

      <div className="syllabus-top">

        <div>
          <span className="eyebrow">YOUR LEARNING ROADMAP</span>

          <h1>
            A clear path<br />
            to <em>real skills.</em>
          </h1>

          <p>
            A sample six-week web development learning path.
            Move through each module, practise the concepts,
            and finish with a project you can share.
          </p>

          <div className="facts">
            <span><b>06</b>weeks</span>
            <span><b>05</b>modules</span>
            <span><b>15</b>lessons</span>
          </div>

          <Link className="plain-link" to="/courses">
            Browse all courses →
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85"
          alt="Laptop and notebook"
        />

      </div>

      <div className="outline">

        <div className="section-head">
          <div>
            <span className="eyebrow">COURSE OUTLINE</span>
            <h2>What you'll <em>learn.</em></h2>
          </div>

          <small>WEB DEVELOPMENT · BEGINNER</small>
        </div>

        {units.map((unit, i) => (
          <article className="unit" key={unit[0]}>

            <button onClick={() => setOpen(open === i ? -1 : i)}>

              <b>0{i + 1}</b>

              <span>
                <strong>{unit[0]}</strong>
                <small>{unit[1]}</small>
              </span>

              <small>{unit[2].length} lessons</small>

              <i>{open === i ? '−' : '+'}</i>

            </button>

            {open === i && (
              <ol>
                {unit[2].map((lesson, j) => (
                  <li key={lesson}>
                    ✓
                    <span>{lesson}</span>
                    <small>Lesson {j + 1}</small>
                  </li>
                ))}
              </ol>
            )}

          </article>
        ))}

      </div>

    </section>
  )
}