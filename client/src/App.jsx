import { useEffect, useState } from 'react';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('https://practical15-backend.vercel.app/api/message')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => console.log(error));
  }, []);

  return (
    <div>
      <h1>MERN Stack Application</h1>
      <h2>{message}</h2>
    </div>
  );
}

export default App;