import { Link } from 'react-router-dom'

const courses = [
  ['DEVELOPMENT', 'Web Development Fundamentals', 'Beginner · 6 weeks', 'photo-1498050108023-c5249f4df085'],
  ['DATA & AI', 'Introduction to Data Science', 'Beginner · 8 weeks', 'photo-1551288049-bebda4e38f71'],
  ['DESIGN', 'UI/UX Design Essentials', 'All levels · 4 weeks', 'photo-1558655146-d09347e92766']
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">✦ YOUR NEXT CHAPTER STARTS HERE</span>

          <h1>
            Make learning<br />
            your <em>superpower.</em>
          </h1>

          <p>
            Build real-world skills, explore new ideas, and create a future
            you feel excited about — one lesson at a time.
          </p>

          <div className="actions">
            <Link className="btn" to="/courses">
              Explore courses ↗
            </Link>

            <Link className="plain-link" to="/about">
              Discover Learnora →
            </Link>
          </div>

          <div className="proof">
            <div className="avatars">
              <i>AS</i>
              <i>MK</i>
              <i>RJ</i>
            </div>

            <span>
              <b>A community that keeps growing</b>
              <small>Learn something meaningful today.</small>
            </span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"
            alt="Students learning together"
          />

          <div className="float-card">
            <b>✦ Small steps.</b>
            <small>Big possibilities.</small>
          </div>

          <div className="image-caption">
            A better way to learn, every day.
          </div>
        </div>
      </section>

      <section className="stats">
        <div><b>Learn</b><span>with clarity</span></div>
        <div><b>Practice</b><span>with purpose</span></div>
        <div><b>Grow</b><span>with confidence</span></div>
        <div><b>Repeat</b><span>at your own pace</span></div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">THE LEARNORA APPROACH</span>
            <h2>
              Learning that moves<br />
              you <em>forward.</em>
            </h2>
          </div>

          <p>
            Great learning is more than watching videos. It is about
            understanding, applying, and building confidence along the way.
          </p>
        </div>

        <div className="features">
          <article>
            <b>✦</b>
            <h3>Learn at your pace</h3>
            <p>Flexible lessons that fit around your schedule and learning style.</p>
          </article>

          <article>
            <b>◎</b>
            <h3>Practical projects</h3>
            <p>Turn concepts into skills with guided, hands-on practice.</p>
          </article>

          <article>
            <b>↗</b>
            <h3>Track your growth</h3>
            <p>See your progress and keep moving towards your goals.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">FIND YOUR STARTING POINT</span>
            <h2>
              Explore what you<br />
              can <em>become.</em>
            </h2>
          </div>

          <Link className="plain-link" to="/courses">
            View all courses →
          </Link>
        </div>

        <div className="cards">
          {courses.map(course => (
            <article className="course-card" key={course[1]}>
              <div className="course-img">
                <img
                  src={`https://images.unsplash.com/${course[3]}?auto=format&fit=crop&w=900&q=85`}
                  alt={course[1]}
                />
                <span>{course[0]}</span>
              </div>

              <div className="card-body">
                <small>{course[2]}</small>
                <h3>{course[1]}</h3>
                <Link to="/courses">Explore course ↗</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div>
          <span className="eyebrow">READY WHEN YOU ARE</span>
          <h2>
            Your goals deserve<br />
            a <em>first step.</em>
          </h2>
        </div>

        <Link className="btn light-btn" to="/courses">
          Start exploring ↗
        </Link>
      </section>
    </>
  )
}