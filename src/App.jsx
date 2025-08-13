//import { CORE_CONCEPTS } from './data.js';

import Header from './Components/Header.jsx';
import TabButton from './TabButton.jsx';
import CoreConcepts from './Components/CoreConcepts.jsx';
//import Examples from './Components/Examples.jsx';

import { useState } from 'react';
import { EXAMPLES } from './data.js';
//import Examples from './Components/Examples.jsx';
// function Coreconcept({image, title, description}){
//   return(
//     <li>
//       <img src={image} alt={title}/>
//       <h3>{title}</h3>
//       <p>{description}</p>  
//     </li>
//   )
// }
function App() {
  const [selectedTopic,setselectedTopic]=useState();
  function handleSelect(selectedButton){
    // selectedButton=>components/jsx/props/state
    setselectedTopic(selectedButton)
    //console.log(selectedTopic)
  }
  return (
    <>
      <Header/>
      <main>
         <CoreConcepts/> 
        <section id="examples">
          <h2>Examples</h2>
          <menu> 
            {/* <TabButton onSelect={handleSelect}>Components</TabButton> //now rather than passing handleSelect we will be passing an arrow function */}
            <TabButton isSelected={selectedTopic==='components'} onSelect={()=>handleSelect('components')}>Components</TabButton>
            <TabButton isSelected={selectedTopic==='jsx'} onSelect={()=>handleSelect('jsx')}>JSX</TabButton>
            <TabButton isSelected={selectedTopic==='props'} onSelect={()=>handleSelect('props')}>Props</TabButton>
            <TabButton isSelected={selectedTopic==='state'} onSelect={()=>handleSelect('state')}>State</TabButton>
          </menu>
          {!selectedTopic ? <p>"please select a topic"</p> :null} 
             {/* we will need these in react os that when no value is selected a text is shown otherwise a blank screen will be shown if we use useState()*/}
          {selectedTopic?<div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>
              {EXAMPLES[selectedTopic].code}
              </code>
            </pre>
          </div> :null}
        </section> 
      </main>
    </>
  );
}

export default App;
// 