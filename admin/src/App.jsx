import { Toaster } from 'react-hot-toast';
import './App.css'
import Router from './routes/Router';
import Store from './store/Store';

function App() {

  return (
    <Store>
      <Router /> 
      <Toaster position='top-right' />
    </Store>
  )
}

export default App;
