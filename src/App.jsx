import ProfileCards from './exercises/ProfileCards'
import ProductCards from './exercises/ProductCards'
import Counter from './exercises/Counter'
import LiveTextPreview from './exercises/LiveTextPreview'
import PasswordToggle from './exercises/PasswordToggle'
import StudentList from './exercises/StudentList'
import DigitalClock from './exercises/DigitalClock'
import ThemeSwitcher from './exercises/ThemeSwitcher'
import { products, profiles, students } from './exerciseData'

const exercises = [
  { id: 'profiles', title: 'Personal Profile Cards', Component: ProfileCards, props: { profiles } },
  { id: 'products', title: 'Reusable Product Cards', Component: ProductCards, props: { products } },
  { id: 'counter', title: 'Counter', Component: Counter },
  { id: 'preview', title: 'Live Text Preview', Component: LiveTextPreview },
  { id: 'password', title: 'Show/Hide Password', Component: PasswordToggle },
  { id: 'students', title: 'Student List', Component: StudentList, props: { students } },
  { id: 'clock', title: 'Digital Clock', Component: DigitalClock },
  { id: 'theme', title: 'Theme Switcher', Component: ThemeSwitcher },
]

export default function App() {
  return (
    <main>
      <h1>Day 22 – React Fundamentals</h1>
      <nav aria-label="Exercises">
        {exercises.map(({ id, title }, index) => (
          <a key={id} href={`#${id}`}>{index + 1}. {title}</a>
        ))}
      </nav>
      {exercises.map(({ id, title, Component, props }, index) => (
        <section className="exercise" id={id} key={id} aria-labelledby={`${id}-title`}>
          <h2 id={`${id}-title`}>{index + 1}. {title}</h2>
          <Component {...props} />
        </section>
      ))}
    </main>
  )
}
