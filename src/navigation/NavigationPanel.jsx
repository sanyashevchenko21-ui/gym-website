import './Navigation.css'
import {useState, useEffect} from "react";
import dictionary from '../Dictionary.jsx'
import Home from "../Home/Home.jsx";
import {LogIn} from "../LogIn/LogIn.jsx";
import {LogIn2} from "../LogIn/LogIn2.jsx";
import Contacts from "../Contacts/Contacts.jsx";
import Prices from "../Prices/Prices.jsx";
import Trainers from "../Trainers/Trainers.jsx";
import TrainerLedWorkout from "../WorkoutPlans/Trainer-Led Workout.jsx";
import SelfLedWorkout from "../WorkoutPlans/Self-Guided Workout.jsx";
import GroupWorkout from "../WorkoutPlans/Group Workout.jsx";
export default function NavigationPanel() {
    const[state,newState]=useState("eng")
    const[tab,newTab]=useState("home")
    const[stateForOpenLogIn,setStateForOpenLogIn]=useState(false)
    const[stateForOpenLogIn2,setStateForOpenLogIn2]=useState(false)


    const[isVisible,setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY

            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setIsVisible(false);
            } else if (currentScrollY < lastScrollY) {
                setIsVisible(true);
            }
            setLastScrollY(currentScrollY)
        }
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY])


    const[stateForOpenWorkout,setStateForOpenWorkout]=useState(false)//for open button WorkoutPlans
    const[stateForOpenTimetable,setStateForOpenTimetable]=useState(false)//for open button Timetable

    const[flag,setflag]=useState(false)// for open translate
    return (

        <div>
                <section className={isVisible ? "centerBlock" : "centerBlock hidden"}>
            <img onClick={() => newTab("home")} className="logo" src="/logo.png"/>
                    <div className="positionForButton_WorkoutPlans">
            <button className="buttonCenterBlock" onClick={() => setStateForOpenTimetable(!stateForOpenTimetable)} onBlur={() => setStateForOpenTimetable(!stateForOpenTimetable)}>{dictionary[state].Timetable}</button>
                    <ul className={stateForOpenTimetable ? "ul_WorkoutPlans_true" : "ul_WorkoutPlans_false"}>
                        <li><button className="ul_button_WorkoutPlans">Group Workout</button></li>
                        <li><button className="ul_button_WorkoutPlans">Trainer-Led Workout</button></li>
                    </ul>
                    </div>
                        <div className="positionForButton_WorkoutPlans">
            <button className="buttonCenterBlock" onClick={() => setStateForOpenWorkout(!stateForOpenWorkout)} onBlur={() => setStateForOpenWorkout(!stateForOpenWorkout)}>{dictionary[state].WorkoutPlans}</button>
                        <ul className={stateForOpenWorkout ? "ul_WorkoutPlans_true" : "ul_WorkoutPlans_false"}>
                            <li><button className="ul_button_WorkoutPlans" onMouseDown={() => newTab("GroupWorkout")}>Group Workout</button></li>
                            <li><button className="ul_button_WorkoutPlans" onMouseDown={() => newTab("TrainerLedWorkout")}>Trainer-Led Workout</button></li>
                            <li><button className="ul_button_WorkoutPlans" onMouseDown={() => newTab("SelfGuidedWorkout")}>Self-Guided Workout</button></li>
                        </ul>
                    </div>
            <button className="buttonCenterBlock" onClick={() => newTab("trainers")}>{dictionary[state].Trainers}</button>
            <button className="buttonCenterBlock" onClick={() => newTab("prices")}>{dictionary[state].Prices}</button>
            <button className="buttonCenterBlock" onClick={() => newTab("contacts")}>{dictionary[state].Contacts}</button>
                    <div className="langBlock">
                        <button className="buttonCenterBlock_BookAWorkout" onClick={() => setStateForOpenLogIn(true)}>{dictionary[state].BookAWorkout}</button>
                        <button className="buttonCenterBlock" onClick={() => setStateForOpenLogIn(true)}><img src="/profile.svg" className="buttonCenterBlock_profile"/></button>
                        <button className="button_flag" onBlur={() => setflag(false)}><img src={state === "eng" ? "/flag_usa.png" : state === "ua" ? "/flag_ua.png" : "/flag_usa.png"}
                                onClick={() => setflag(!flag)} className="img_flag"/>
                        </button>
                        <ul className={flag ? "ul_lang_T" : "ul_lang_F"}>
                            <p className="button_lang" onMouseDown={() => newState("eng")}>ENG</p>
                            <p className="button_lang" onMouseDown={() => newState("ua")}>UA</p>
                        </ul>
                    </div>
                </section>
            {tab === "home" && <Home lang={state} openLog={() => setStateForOpenLogIn(true)}/>}
            {/*{tab === "timetable" && </>}*/}
            {/*{stateForOpenWorkout && <WorkoutPlans lang={state} />}*/}
            {tab === "trainers" && <Trainers lang={state}/>}
            {tab === "prices" && <Prices lang={state} openLog={() => setStateForOpenLogIn(true)}/>}
            {tab === "contacts" && <Contacts lang={state} openLog={() => setStateForOpenLogIn(true)}/>}
            {/*{tab === "profile" && </>}*/}
            {stateForOpenLogIn && <LogIn lang={state} onClose={() => setStateForOpenLogIn(false)}
                                                      clickLogIn={() =>{
                                                          setStateForOpenLogIn(false);
                                                          setStateForOpenLogIn2(true);
                                                      }}
                                         />
                }
            {stateForOpenLogIn2 && <LogIn2 lang={state} onClose={() => setStateForOpenLogIn2(false)}
                                                      clickSignUp={() => {
                                                          setStateForOpenLogIn2(false)
                                                          setStateForOpenLogIn(true)
                                                      }}
                                                      onBack={() => {
                                                            setStateForOpenLogIn2(false)
                                                            setStateForOpenLogIn(true)
                                                        }}
                                              />
                }
            {tab === "TrainerLedWorkout" && <TrainerLedWorkout lang={state} openLog={() => setStateForOpenLogIn(true)}/>}
            {tab === "SelfGuidedWorkout" && <SelfLedWorkout lang={state} openLog={() => setStateForOpenLogIn(true)}/>}
            {tab === "GroupWorkout" && <GroupWorkout lang={state} openLog={() => setStateForOpenLogIn(true)}/>}
        </div>
    )
}