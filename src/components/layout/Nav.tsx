import { NavLink } from 'react-router-dom'
import styles from './Nav.module.scss'

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.name}>
          Amanda Larson
        </NavLink>
        <ul className={styles.links}>
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              end
            >
              About
            </NavLink>
          </li>
          {/* <li>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              Projects
            </NavLink>
          </li> */}
        </ul>
      </div>
    </nav>
  )
}