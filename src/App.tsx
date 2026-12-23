import dailyProjects from './work/michigan-daily.json'
import personalProjects from './work/personal.json'
import Footer from './ts/Footer'
import Gallery from './ts/Gallery'
import Header from './ts/Header'
import Timeline from './ts/Timeline'
import './App.css'

function App() {
  return (
    <main className="portfolio">
      <Header />

      <section className="projects-section" aria-labelledby="projects-heading">
        <div className="section-heading">
          <h2 id="projects-heading">Projects</h2>
        </div>

        <Gallery id="michigan-daily" title="The Michigan Daily" projects={dailyProjects} />
        <Gallery title="Personal" projects={personalProjects} />
      </section>

      <Timeline />
      <Footer />
    </main>
  )
}

export default App
