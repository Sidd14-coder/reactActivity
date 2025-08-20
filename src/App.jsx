import './App.css'
import Usercard from './components/Usercard'
import messiImage from './assets/messi.jpeg';
import rohitImage from './assets/rohit.jpeg';
import viratImage from './assets/virat.jpeg';
import sahilImage from './assets/sahil.png';

function App() {
  return (
    <div className='container'>
      <Usercard name="Ayush" p="Best player in the world" img={messiImage}/>
      <Usercard name="Siddhesh" p="Future Tech Creator from India" img={viratImage}/>
      <Usercard name="Sahil" p="Future AIML Engineer" img={sahilImage}/>
      <Usercard name="Parth" p="Future Data Scientist" img={rohitImage}/>
    </div>
  )
}

export default App
