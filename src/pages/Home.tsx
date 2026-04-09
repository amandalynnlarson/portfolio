import styles from './Home.module.scss'

const skills = {
  'Languages & Frameworks': ['React', 'JavaScript', 'HTML', 'CSS / SCSS'],
  'Tools & Platforms': ['Contentful', 'Git / GitHub', 'VS Code', 'npm / yarn', 'Chrome DevTools'],
  'Testing': ['Jest', 'Testing Library'],
  'Design & Creative': ['Figma', 'Adobe Creative Cloud', 'Affinity Suite', 'Digital Photography'],
  'Other': ['Responsive design', 'Technical documentation', 'UI/UX principles'],
}

const experience = [
  {
    title: 'Software Engineer',
    company: 'SmartThings',
    period: 'Sep 2022 - Mar 2026',
    bullets: [
      'Owned the redesign of the developer-facing website — implemented UI from Figma files through to launch',
      'Built and maintained marketing web pages using React and Contentful',
      'Improved internal documentation to reduce onboarding friction and support team knowledge sharing',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'ReachLocal',
    period: 'Oct 2020 - Sep 2022',
    bullets: [
      'Built and maintained frontend features and UI components in React and TypeScript',
      'Wrote developer documentation that improved consistency and clarity across teams',
      'Supported GKE resources and New Relic monitoring integration',
    ],
  },
  {
    title: 'Systems Engineer',
    company: 'ReachLocal',
    period: 'Dec 2017 - Oct 2020',
    bullets: [
      'Provisioned and managed AWS resources and monitored legacy systems across teams',
      'Built and maintained internal tools using Ruby on Rails, JavaScript, and Google Data Studio',
      'Designed monitoring dashboards to surface system health across multiple teams',
    ],
  },
]

const education = [
  {
    degree: 'Full-Stack Web Development',
    school: 'Flatiron School',
    detail: 'Completed Dec 2017 · HTML, CSS, Ruby, Rails, JavaScript, React, Redux',
  },
  {
    degree: 'B.S. Outdoor Recreation Leadership & Management',
    school: 'Northern Michigan University',
    detail: 'Minor: Art and Design — Graphic Design & Photography · Magna Cum Laude · 2012',
  },
]

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerText}>
            <h1 className={styles.name}>Amanda Larson</h1>
            <p className={styles.title}>Frontend Developer</p>
            <p className={styles.summary}>
              I build and maintain web interfaces. I build frontend components confidently
              from Figma files, and write documentation people actually use. My background as an
              outdoor guide and team building facilitator shaped how I approach problem-solving,
              communication, and collaboration in ways that still show up in my work every day.
              I'm looking for a mid-level frontend role at a company where culture is as important
              as the code.
            </p>
          </div>
          <img  className={styles.headshot} src="src/pages/assets/headshot.jpg" alt="Amanda Larson" />
        </div>
      </header>

      <div className={styles.content}>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Experience</h2>
          <div className={styles.experienceList}>
            {experience.map((job) => (
              <div key={job.company + job.period} className={styles.job}>
                <div className={styles.jobHeader}>
                  <div>
                    <span className={styles.jobTitle}>{job.title}</span>
                    <span className={styles.jobCompany}> · {job.company}</span>
                  </div>
                  <span className={styles.jobPeriod}>{job.period}</span>
                </div>
                <ul className={styles.bullets}>
                  {job.bullets.map((bullet, i) => (
                    <li key={i}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Skills</h2>
          <div className={styles.skillsGrid}>
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className={styles.skillGroup}>
                <h3 className={styles.skillCategory}>{category}</h3>
                <p className={styles.skillItems}>{items.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Education</h2>
          <div className={styles.educationList}>
            {education.map((ed) => (
              <div key={ed.school}>
                <div className={styles.educationHeader}>
                  <span className={styles.degree}>{ed.degree}</span>
                  <span className={styles.school}>{ed.school}</span>
                </div>
                <p className={styles.educationDetail}>{ed.detail}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  )
}