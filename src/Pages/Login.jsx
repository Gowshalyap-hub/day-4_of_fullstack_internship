import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [message, setMessage] = useState('')

  function submit(e) {
    e.preventDefault()

    if (!email.trim() || !password.trim()) {
      setMessage('Please enter both your email and password.')
      return
    }

    setMessage(
      'Demo sign-in successful! Connect a backend to enable real accounts.'
    )
  }

  return (
    <section className="login">

      <div className="login-image">

        <img
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85"
          alt="Students studying together"
        />

        <div>
          <span>✦ A SPACE TO GROW</span>

          <h2>
            Every expert<br />
            was once a <em>beginner.</em>
          </h2>

          <p>
            Show up curious. Leave a little more confident.
          </p>
        </div>

      </div>

      <div className="login-panel">

        <div className="login-box">

          <span className="eyebrow">WELCOME BACK</span>

          <h1>
            Good to see<br />
            <em>you again.</em>
          </h1>

          <p>Sign in to continue your learning journey.</p>

          <form onSubmit={submit}>

            <label htmlFor="email">Email address</label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />

            <div className="password-label">
              <label htmlFor="password">Password</label>

              <button
                type="button"
                onClick={() =>
                  setMessage(
                    'Password reset can be added when you connect authentication.'
                  )
                }
              >
                Forgot password?
              </button>
            </div>

            <div className="password-field">

              <input
                id="password"
                type={show ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />

              <button
                type="button"
                onClick={() => setShow(!show)}
              >
                {show ? 'Hide' : 'Show'}
              </button>

            </div>

            <button className="btn submit" type="submit">
              Sign in ↗
            </button>

            {message && (
              <div className="notice" role="status">
                {message}
              </div>
            )}

          </form>

          <div className="signup">
            New to Learnora? <Link to="/courses">Explore courses</Link>
          </div>

          <small className="demo-note">
            Front-end demo only. Real sign-in requires backend authentication.
          </small>

        </div>

      </div>

    </section>
  )
}