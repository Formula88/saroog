import Header from './components/layout/Header/Header'
import Footer from './components/layout/Footer/Footer'
import Home from './pages/Home/Home'

function App() {
  return (
    <div className="app-layout">
      <Header />
      <main id="main-content">
        <Home />
      </main>
      <Footer />
    </div>
  )
}

export default App
