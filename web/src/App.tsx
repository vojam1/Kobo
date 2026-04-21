import ImageForm from "./components/ImageForm.tsx";
import './App.css'

const App = () => {
  return (
    <div className="mainContainer">
      <header className="appHeader">
        <h1>Kobo Text Extractor</h1>
      </header>

      <main className="contentArea">
        <ImageForm />
      </main>

      <footer className="appFooter">
        <p>&copy; {new Date().getFullYear()} Kobo OCR Tool • Site by Vojin Milenkovic</p>
      </footer>
    </div>
  )
}

export default App
