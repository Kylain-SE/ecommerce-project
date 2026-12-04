import { useState, } from 'react'
import { ChatInput } from './components/Chatinput';
import { ChatMessages } from './components/ChatMessages';
import './App.css'


function App() {
  const [chatMessages, setChatMessages] = useState([{
    message: 'hello chatbot',
    sender: 'user',
    id: 'id1'
  }, {
    message: 'Hello! How can i help you?',
    sender: 'robot',
    id: 'id2'
  }, {
    message: 'can you get me todays date?',
    sender: 'user',
    id: 'id3'
  }, {
    message: 'Today is December 1',
    sender: 'robot',
    id: 'id4'
  }, {
    message: 'how about to flip a coin',
    sender: 'user',
    id: 'id5'
  }, {
    message: 'Sure! You got heads',
    sender: 'robot',
    id: 'id6'
  }]);
  // const chatMessages = array[0];
  // const setChatMessages = array[1];

  return (
    <div className="app-container">
      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App