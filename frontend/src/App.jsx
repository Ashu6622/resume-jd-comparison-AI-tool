import {BrowserRouter, Routes, Route} from 'react-router-dom';
import UploadPage from './pages/UploadPage'
import ResultPage from './pages/ResultPage'
import LoginPage from './pages/LoginPage'
import {useState} from 'react'


function App(){

    const [data, setData] = useState(null);

    return(
        <BrowserRouter>
                <Routes>
                    <Route path='/'  element = {<LoginPage/>} />
                    <Route path='/upload-doc'  element = {<UploadPage setData={setData}/>} />
                    <Route path='/analysed-result/:id'  element = {<ResultPage data={data} />} />
                    <Route />
                </Routes>
        </BrowserRouter>
    )
}

export default App;