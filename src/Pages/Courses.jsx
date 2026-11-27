import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const data = [
  {
    cat: 'Development',
    title: 'Web Development Fundamentals',
    desc: 'Understand how the web works and build your first responsive website.',
    level: 'Beginner',
    time: '6 weeks',
    img: 'photo-1498050108023-c5249f4df085'
  },
  {
    cat: 'Data & AI',
    title: 'Introduction to Data Science',
    desc: 'Explore data, discover patterns, and learn the foundations of analysis.',
    level: 'Beginner',
    time: '8 weeks',
    img: 'photo-1551288049-bebda4e38f71'
  },
  {
    cat: 'Design',
    title: 'UI/UX Design Essentials',
    desc: 'Learn user-centred design, wireframes, and interface basics.',
    level: 'All levels',
    time: '4 weeks',
    img: 'photo-1558655146-d09347e92766'
  },
  {
    cat: 'Development',
    title: 'JavaScript for the Modern Web',
    desc: 'Build interactive experiences using core JavaScript concepts.',
    level: 'Intermediate',
    time: '5 weeks',
    img: 'photo-1516321318423-f06f85e504b3'
  },
  {
    cat: 'Business',
    title: 'Communication & Presentation',
    desc: 'Share ideas clearly and present your work with confidence.',
    level: 'All levels',
    time: '3 weeks',
    img: 'photo-1552664730-d307ca884978'
  },
  {
    cat: 'Data & AI',
    title: 'AI Foundations',
    desc: 'Get a friendly introduction to machine learning and responsible AI.',
    level: 'Beginner',
    time: '6 weeks',
    img: 'photo-1677442136019-21780ecad995'
  }
]

export default function Courses() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return data.filter(course =>
      (category === 'All' || course.cat === category) &&
      `${course.title} ${course.desc}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [category, search])

  return (
    <section className="catalog">

      <div className="center-heading">
        <span className="eyebrow">THE COURSE LIBRARY</span>

        <h1>
          Find a skill.<br />
          <em>Find your next.</em>
        </h1>

        <p>
          Thoughtful courses to help you learn something useful
          and put it into practice.
        </p>
      </div>

      <div className="catalog-tools">

        <div className="filters">
          {['All', 'Development', 'Data & AI', 'Design', 'Business'].map(c => (
            <button
              key={c}
              className={category === c ? 'selected' : ''}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        <input
          className="search"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="⌕ Search courses..."
        />

      </div>

      <div className="cards">

        {filtered.map(course => (
          <article className="course-card" key={course.title}>

            <div className="course-img">
              <img
                src={`https://images.unsplash.com/${course.img}?auto=format&fit=crop&w=900&q=85`}
                alt={course.title}
              />

              <span>{course.cat}</span>
            </div>

            <div className="card-body">
              <small>{course.level} · {course.time}</small>

              <h3>{course.title}</h3>

              <p>{course.desc}</p>

              <Link to="/syllabus">
                View learning path ↗
              </Link>
            </div>

          </article>
        ))}

      </div>

      {filtered.length === 0 && (
        <div className="empty">
          <h3>No courses found</h3>
          <p>Try another search or clear the filters.</p>

          <button
            className="btn"
            onClick={() => {
              setCategory('All')
              setSearch('')
            }}
          >
            Clear filters
          </button>
        </div>
      )}

    </section>
  )
}