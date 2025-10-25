import {BrowserRouter, Routes, Route} from 'react-router-dom';
import {useState} from 'react'

import UploadPage from './pages/UploadPage'
import ResultPage from './pages/ResultPage'
import LoginPage from './pages/LoginPage'
import AuthProvider from './components/AuthProvider'


function App(){

    const [data, setData] = useState(null);

    return(
        <BrowserRouter>
                <Routes>
                    <Route path='/'  element = {
                        <AuthProvider>
                            <LoginPage/>
                        </AuthProvider>
                        } />
                    
                    <Route path='/upload-doc'  element = {
                        <AuthProvider>
                            <UploadPage setData={setData}/>
                        </AuthProvider>
                    } />
                    <Route path='/analysed-result/:id'  element = {
                        <AuthProvider>
                            <ResultPage data={data} />
                        </AuthProvider>
                        } />
                    <Route />
                </Routes>
        </BrowserRouter>
    )
}

export default App;