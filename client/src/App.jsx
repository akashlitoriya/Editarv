import './App.css'
import Router from '@routes/Router';
import QueryClientWrapper from '@utils/QueryClient'

function App() {

  return (
    <>
      <QueryClientWrapper>
        <Router />
      </QueryClientWrapper>
    </>
  )
}

export default App
