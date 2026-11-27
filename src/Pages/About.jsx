import { Link } from 'react-router-dom'

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div>
          <span className="eyebrow">A LITTLE ABOUT US</span>

          <h1>
            Learning should<br />
            open <em>doors.</em>
          </h1>

          <p>
            Learnora is a learning space for curious people who want to
            understand more, do more, and shape what comes next.
          </p>

          <Link className="btn" to="/courses">
            Find your course ↗
          </Link>
        </div>

        <img
          src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
          alt="Students collaborating"
        />
      </section>

      <section className="section two-col">
        <div>
          <span className="eyebrow">OUR BELIEF</span>
          <h2>
            Education is not<br />
            a destination.<br />
            <em>It's a journey.</em>
          </h2>
        </div>

        <div>
          <p className="big-copy">
            We believe everyone should have access to learning that feels
            clear, practical, and inspiring.
          </p>

          <p>
            That is why Learnora brings structured learning paths,
            approachable lessons, and practical activities together in
            one welcoming place.
          </p>

          <p>
            Our goal is simple: help learners move from curiosity to
            confidence, with a little more direction at every step.
          </p>
        </div>
      </section>

      <section className="values">
        <span className="eyebrow">WHAT GUIDES US</span>
        <h2>Our values, in <em>action.</em></h2>

        <div className="features">
          <article>
            <b>01</b>
            <h3>Clarity first</h3>
            <p>Make complex ideas easier to understand, without losing what matters.</p>
          </article>

          <article>
            <b>02</b>
            <h3>Progress over perfection</h3>
            <p>Celebrate steady improvement and give yourself room to grow.</p>
          </article>

          <article>
            <b>03</b>
            <h3>Learning by doing</h3>
            <p>Connect knowledge to real tasks, projects, and everyday challenges.</p>
          </article>
        </div>
      </section>

      <section className="cta">
        <div>
          <span className="eyebrow">COME LEARN WITH US</span>
          <h2>
            Curiosity looks<br />
            good on <em>you.</em>
          </h2>
        </div>

        <Link className="btn light-btn" to="/courses">
          Explore courses ↗
        </Link>
      </section>
    </>
  )
}