import './App.css'
import Router from '@routes/Router';
import QueryClientWrapper from '@utils/QueryClient'
import { Toaster } from 'react-hot-toast';

function App() {

  return (
    <>
      <QueryClientWrapper>
        <Router />
        <Toaster position='bottom-right' />
      </QueryClientWrapper>
    </>
  )
}

export default App
