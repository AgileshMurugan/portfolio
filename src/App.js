import './App.css';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Home } from './Home/home';
import { Body } from './Body/body';
import { Skills } from './Skills/skills';
import { About } from './About/about';
import { Footer } from './About/Footer/footer';
import { Form } from './Form/form';

function App() {
  return (
    <>
    <Home/>
    <Body/>
    <About/>
    <Skills/>
    <Form/>
    <Footer/>
    </>

  );
}

export default App;
