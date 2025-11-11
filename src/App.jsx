import Header from './components/header.jsx'
import ContactInfo from './components/contact-info-section.jsx'
import SocialLinks from './components/social-links-section.jsx'
import About from './components/about-section.jsx'

function App() {
  return (
    <main className='business-card'>
      <Header />
      <ContactInfo />
      <SocialLinks />
      <About />
    </main>
  )
}

export default App
