import React, { useState } from 'react'

function Sidebar({ collapsed, onNav }) {
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      <div className="brand">🎓 StudentDash</div>
      <nav className="nav">
        <button onClick={() => onNav('dashboard')} className="navitem active">Dashboard</button>
        <button onClick={() => onNav('courses')} className="navitem">Courses</button>
        <button onClick={() => onNav('marks')} className="navitem">Marks</button>
        <button onClick={() => onNav('notifications')} className="navitem">Notifications</button>
        <button onClick={() => onNav('settings')} className="navitem">Settings</button>
      </nav>
      <div className="profile">
        <img src="https://via.placeholder.com/48" alt="avatar" />
        <div>
          <div className="name">Alex Johnson</div>
          <div className="role">Student</div>
        </div>
      </div>
    </aside>
  )
}

function Topbar({ onToggle }) {
  return (
    <header className="topbar">
      <div className="left">
        <button className="hamburger" onClick={onToggle}>☰</button>
        <h1 className="title">Dashboard</h1>
      </div>
      <div className="right">
        <input className="search" placeholder="Search courses, marks..." />
        <button className="btn primary">New</button>
      </div>
    </header>
  )
}

function StatCard({ title, value, subtitle }) {
  return (
    <div className="card statcard">
      <div className="card-title">{title}</div>
      <div className="card-value">{value}</div>
      <div className="card-sub">{subtitle}</div>
    </div>
  )
}

function Activities({ items }) {
  return (
    <div className="card activities">
      <div className="card-title">Recent Activities</div>
      <ul>
        {items.map((it, idx) => (
          <li key={idx}>
            <div className="act-left">
              <div className="dot" />
              <div className="act-text">{it.text}</div>
            </div>
            <div className="act-time">{it.time}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false)
  const [view, setView] = useState('dashboard')

  const activities = [
    { text: 'Assignment 3 graded - Data Structures (A)', time: '2 hrs ago' },
    { text: 'New announcement: Lab closed on Friday', time: '1 day ago' },
    { text: 'Marks updated for OS midterm', time: '3 days ago' },
  ]

  return (
    <div className={`app ${collapsed ? 'sb-collapsed' : ''}`}>
      <Sidebar collapsed={collapsed} onNav={setView} />
      <div className="main">
        <Topbar onToggle={() => setCollapsed(s => !s)} />

        <div className="content">
          {/* Quick stats row */}
          <section className="grid grid-stats">
            <StatCard title="Total Courses" value={6} subtitle="Active this semester" />
            <StatCard title="Overall Avg" value={`84%`} subtitle="Across all courses" />
            <StatCard title="Notifications" value={3} subtitle="Unread" />
          </section>

          {/* Two column area */}
          <section className="grid grid-main">
            <div className="card col-left">
              <h2 className="card-title">My Courses & Marks</h2>
              <table className="marks">
                <thead>
                  <tr><th>Course</th><th>Code</th><th>Marks</th></tr>
                </thead>
                <tbody>
                  <tr><td>Data Structures</td><td>CS201</td><td>92</td></tr>
                  <tr><td>Operating Systems</td><td>CS301</td><td>88</td></tr>
                  <tr><td>DBMS</td><td>CS303</td><td>86</td></tr>
                </tbody>
              </table>
            </div>

            <div className="col-right">
              <Activities items={activities} />

              <div className="card upload">
                <div className="card-title">Upload Profile Photo</div>
                <div className="uploader">
                  <input id="file" type="file" accept="image/*" onChange={(e) => {
                    const f = e.target.files && e.target.files[0]
                    if (!f) return
                    const url = URL.createObjectURL(f)
                    document.getElementById('preview').src = url
                  }} />
                  <img id="preview" className="preview" src="https://via.placeholder.com/72" alt="preview" />
                </div>
              </div>

            </div>
          </section>

        </div>
      </div>
    </div>
  )
}
