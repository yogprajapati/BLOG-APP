import { useEffect, useState } from 'react'
import {useDispatch} from 'react-redux'
import authService from './appwrite/auth'
import {login,logout} from './store/authslice'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import {ScaleLoader} from 'react-spinners'
import { Outlet } from 'react-router-dom'
function App() {

  const [loading,setloading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser().then((userData) => {
      if(userData){
        dispatch(login({userData}))
      }else{
        dispatch(logout())
      }
    })
    .catch((err) => {
      console.log("Some error occured :: ",err);
    })
    .finally(() => setloading(false))
  },[])
  
  return !loading ?
  <>
  {/* <div>
  </div> */}
  <Header/>
  <main>
  <Outlet/>
  </main>
  <Footer/>
  </>
  : <>
  <div className='flex justify-center mt-80 text-blue-600'>
  <ScaleLoader />
  </div>
  </>
}

export default App
