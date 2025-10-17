import './ResultPage.css';
import {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';

function ResultPage({data=null}){

    const [report, setReport] = useState(data);
    const [isLoading, setIsLoading] = useState(false);
    const [showDownload, setshowDownload] = useState(false);
    const navigate = useNavigate();
    const {id} = useParams();

    const formatContent = (content) => {
        return content?.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<strong>$1</strong>');
    };

    async function fetchData(){
       
        try{
            setIsLoading(true)
            const response = await fetch(`http://localhost:5050/get-report/${id}`);
            const result = await response.json();
            setReport(result?.data?.report)
            setshowDownload(true)
        }
        catch(error){
            console.log(error.message)
        }
        finally{
            setIsLoading(false);
        }

    }

    useEffect(()=>{
        fetchData()
    }, [id])


    async function handleDelete(){

        try{
            const concern = confirm('Going Back will Deleted this Report Result');
            if(concern){
                const response = await fetch(`http://localhost:5050/delete-report/${id}`,{
                    method:'DELETE'
                });
                const result = await response.json()
                console.log(result);
                navigate('/upload-doc', {replace:true});
            }
        }
        catch(error){
            console.log(error.message)
        }
    }

   if(isLoading){
    return (
        <div className="result-container">
            <div className="loading-container">
                <div className="spinner"></div>
                <h2>Loading your analysis...</h2>
            </div>
        </div>
    )
   }
    
    return(
        <div className="result-container">
            <h1 className="result-title">Resume Analysis Results</h1>

            <div className="btn-div">
                {
                    showDownload ? <button className="download-button">Download the Updated Resume</button> : null
                }
            </div>
            <div>
                Download the Question Bank for this Job Interview
            </div>

            <div 
                className="content" 
                dangerouslySetInnerHTML={{ __html: formatContent(report) }}
            />
            
            <div className="button-container">
                <button className="back-button" onClick={handleDelete}>Back</button>
            </div>
        </div>
    )
}

export default ResultPage;