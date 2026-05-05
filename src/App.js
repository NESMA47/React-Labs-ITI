import './App.css';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
function App() {
  return (
    <div className="App">
     <container className="p-10-0">
     <Hero/>
     <AboutMe/>
     <Skills/>
     <Portfolio/>
     <Footer/>
    </container>
     
     </div>
  );
}

export default App;
