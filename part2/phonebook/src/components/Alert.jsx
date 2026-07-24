const Alert = ({show , type ,message})=>{
    if (show){
        if (type==="showAlertUpdateBrowser"){
            return (
                <div color="green" >
                    <h2>{message}</h2>
                </div>
            )
        } else if(type==="showAlertUpdateServer"){
            return (
                <div>
                    <h2 color="red">{message}</h2>
                </div>
            )
        }
    }
}

export default Alert