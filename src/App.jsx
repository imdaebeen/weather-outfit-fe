import { useState } from 'react';
import Signup from './Signup';
import Weather from './Weather';
import './index.css';

export default function App() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('token'));
  return authed ? <Weather /> : <Signup onDone={() => setAuthed(true)} />;
}
