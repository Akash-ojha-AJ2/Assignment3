import "./LoadingSpinner.css"
const LoadingSpinner = () =>{
    return(
        <div className="loading-conatiner">
             <div className="spinner"></div>
             <h2 className="loading-text">Loading Posts...</h2>
             <p className="loading-subtext">(this will take 5 second)</p>
        </div>
    );
}

export default LoadingSpinner