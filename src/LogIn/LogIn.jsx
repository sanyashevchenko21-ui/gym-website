import './LogIn.css'
import {useState} from "react";
import dictionary from "../Dictionary.jsx";
import Home from "../Home/Home.jsx";
import {LogIn2} from "../LogIn/LogIn2.jsx";

export function LogIn({lang, onClose, clickLogIn}) {
    // for name input
    const[name,setName] = useState("")
    const[errorName, setErrorName] = useState(false)
    const detectedErrorName = () => {
        if(name.length < 2 || /\d/.test(name)){
            setErrorName(true)
        }
        else {
            setErrorName(false)
        }
    }

    // for email input
    const[email,setEmail] = useState("")
    const[errorEmail,setErrorEmail] = useState(false)
    const detectedErrorEmail = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(email)){
            setErrorEmail(true)
        }
        else{
            setErrorEmail(false)
        }
    }

    // for password input
    const [password,setPassword] = useState("")
    const [errorPassword,setErrorPassword] = useState(false)
    const detectedErrorPassword = () => {
        if(password.length < 8){
            setErrorPassword(true)
        }
        else{
            setErrorPassword(false)
        }
    }
    const[errorContinue,setErrorContinue] = useState(false)
    const checkContinue = () => {
        if(errorPassword === true || errorEmail === true || errorName === true){
            setErrorContinue(true)
        }
        else{
            setErrorContinue(false)
        }
    }




    return (
        <div className="body">
 <section className="blockLogIn">
     <div className="blockLogIn_img">
            <img src="/logIn2.jpg" className="img_LogIn"/>
     </div>
     <div className="blockLogIn_content">
                <button className="buttonClose" onClick={onClose}>{dictionary[lang].Close}</button>
                <h1 className="h1_TextBlock">{dictionary[lang].SignUp}</h1>
                <h4 className="h4_TextBlock">{dictionary[lang].FullName}</h4>
                {/*//*/}
                <input className={errorName || errorContinue ? "input_T" : "input_F"} type="text" placeholder={dictionary[lang].NameSurname} value={name} onChange={(input) => {setName(input.target.value)}} onBlur={detectedErrorName}/>
                <p className={errorName ? "prompt1_T" : "prompt1_F"}>{dictionary[lang].prompt_1}</p>
                <h4 className="h4_TextBlock">Email</h4>
                {/*//*/}
                <input className={errorEmail ? "input_T" : "input_F"} type="email" placeholder="titangym@gmail.com" value={email} onChange={(input) => {setEmail(input.target.value)}} onBlur={detectedErrorEmail}/>

                <p className={errorEmail ? "prompt2_T" : "prompt2_F"}>{dictionary[lang].prompt_2}</p>
                <h4 className="h4_TextBlock">Password</h4>
                {/*//*/}
                <input className={errorPassword ? "input_T" : "input_F"} type="password" placeholder="********" value={password} onChange={(input) => {setPassword(input.target.value)}} onBlur={detectedErrorPassword}/>

                <p className={errorPassword ? "prompt3_T" : "prompt3_F"}>{dictionary[lang].prompt_3}</p>
                <p className={errorPassword ? "prompt4_T" : "prompt4_F"}>{dictionary[lang].prompt_4}</p>
                <div className="block_with_Last_button">
                <button className="buttonContinue" onClick={checkContinue}>{dictionary[lang].Continue}</button>
                <button className="buttonSignUp">{dictionary[lang].SignUpWithGoogle}</button>
                <div className="lastString">
                    <p>{dictionary[lang].AlreadyHaveAccount}</p>
                    <button className="button_logIn" onClick={clickLogIn}>{dictionary[lang].LogIn}</button>
                </div>
                </div>
     </div>
 </section>
        </div>

    )
}
