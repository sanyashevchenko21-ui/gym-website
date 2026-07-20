import './LogIn.css'
import {useState} from "react";
import dictionary from "../Dictionary.jsx";
import NavigationPanel from "../navigation/NavigationPanel.jsx";

export function LogIn2({lang, onClose, clickSignUp, onBack}) {

    // for email input
    const[email2,setEmail2] = useState("")
    const[errorEmail2,setErrorEmail2] = useState(false)
    const detectedErrorEmail = () => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if(!emailRegex.test(email2)){
            setErrorEmail2(true)
        }
        else{
            setErrorEmail2(false)
        }
    }

    // for password input
    const [password2,setPassword2] = useState("")
    const [errorPassword2,setErrorPassword2] = useState(false)
    const detectedErrorPassword = () => {
        if(password2.length < 8){
            setErrorPassword2(true)
        }
        else{
            setErrorPassword2(false)
        }
    }





    return (
        <div className="body">
 <section className="blockLogIn">
            <img className="img_LogIn" src="/logIn.png"/>
            <div className="blockLogIn_content">
                <button className="buttonClose" onClick={onClose}>{dictionary[lang].Close}</button>
                <button className="buttonBack" onClick={onBack}>back</button>
                <h1 className="h1_TextBlock">{dictionary[lang].LogIn}</h1>
                {/*//*/}
                <h4 className="h4_TextBlock">Email</h4>
                {/*//*/}
                <input className={errorEmail2 ? "input_T" : "input_F"} type="email" placeholder="titangym@gmail.com" value={email2} onChange={(input) => {setEmail2(input.target.value)}} onBlur={detectedErrorEmail}/>

                <p className={errorEmail2 ? "prompt2_T" : "prompt2_F"}>{dictionary[lang].prompt_2}</p>
                <h4 className="h4_TextBlock">Password</h4>
                {/*//*/}
                <input className={errorPassword2 ? "input_T" : "input_F"} type="password" placeholder="********" value={password2} onChange={(input) => {setPassword2(input.target.value)}} onBlur={detectedErrorPassword}/>

                <p className={errorPassword2 ? "prompt3_T" : "prompt3_F"}>{dictionary[lang].prompt_3}</p>
                <p className={errorPassword2 ? "prompt4_T" : "prompt4_F"}>{dictionary[lang].prompt_4}</p>
                <div className="block_with_Last_button">
                <button className="buttonContinue" >{dictionary[lang].Continue}</button>
                <button className="buttonSignUp">{dictionary[lang].SignUpWithGoogle}</button>
                <div className="lastString">
                    <p>{dictionary[lang].YouDontHaveAnAccount}</p>
                    <button className="button_logIn" onClick={clickSignUp}>{dictionary[lang].SignUp2}</button>
                </div>
                </div>
            </div>
 </section>
        </div>

    )
}
