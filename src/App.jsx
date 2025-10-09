import React, { useState } from 'react'
import Header from './components/Header.jsx'
import ChatMessage from './components/ChatMessage.jsx';
import {formaTime} from './utils/chatUtils.js'
import LoadingIndicator from './components/LoadingIndicator.jsx';
import ChatInput from './components/ChatInput.jsx';

const App = () => {

  const [darkMode, setDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [input, setinput] =useState();
  const [messages, setMessages] = useState([
    {
      id : 1,
      text: "Hello, how can I help you ? ",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };



  return (
    <div className='flex flex-col h-screen'>
         <Header toggleDarkMode={toggleDarkMode} darkMode={darkMode}/>
         <div className='flex-1 overflow-y-auto p-4 md:p-6'>
         <div className='max-w-5xl mx-auto space-y-4'>
           <ChatMessage 
           darkMode={darkMode} 
           messages={messages} 
           formaTime={formaTime}
           />
           {isLoading && <LoadingIndicator darkMode={darkMode} />}
         </div>
         </div>
         <ChatInput 
         darkMode={darkMode} 
         input={input} 
         setinput={setinput} 
         loding={isLoading}
         />
    </div>
  )
}

export default App
                                                                 