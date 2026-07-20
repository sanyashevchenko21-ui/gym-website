import "./Trainers.css"
import dictionary from "../Dictionary.jsx";
import {useState} from "react";
import getArrayTrainers from "./ArrayTrainers.jsx"
export default function Trainers({lang}) {
    const[filter, setFilter] = useState(dictionary[lang].AllTrainers);
    const currentTrainers = getArrayTrainers(lang)

    const filterArray = currentTrainers.filter((trainer) => {
        if(filter === dictionary[lang].AllTrainers){
            return true
        }
        return(
                trainer.specification_1_Eng === filter || trainer.specification_1_UA === filter ||
                trainer.specification_2_Eng === filter || trainer.specification_2_UA === filter ||
                trainer.specification_3_Eng === filter || trainer.specification_3_UA === filter
        )
    })
    return (
        <div className="MAINCONTAINER">
            <div className="button_Container">
            <select className="button_filtr" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>{dictionary[lang].AllTrainers}</option>
                <option>{dictionary[lang].Bodybuilding}</option>
                <option>{dictionary[lang].MuscleGain}</option>
                <option>{dictionary[lang].Powerlifting}</option>
                <option>{dictionary[lang].Nutrition}</option>
                <option>{dictionary[lang].CrossFit}</option>
                <option>{dictionary[lang].StrengthTraining}</option>
                <option>{dictionary[lang].FunctionalTraining}</option>
                <option>{dictionary[lang].Pilates}</option>
                <option>{dictionary[lang].FitnessBikini}</option>
                <option>{dictionary[lang].Rehab}</option>
                <option>{dictionary[lang].Biomechanics}</option>
                <option>{dictionary[lang].PostureCorrection}</option>
            </select>
            </div>
            <div className="cardFlexContainer">
            {filterArray.map((trainer) => (
                <section key={trainer.id} className={"mainContainer_CardTrainers"}>
                    <div className="img_trainers">{trainer.img}</div>
                    <div className="secondContainer_CardTrainers">
                        <h2 className="h2_name">{trainer.name}</h2>
                        <p className="p_Trainers"><img src="/specification.svg" className="p_img_Trainers"/>{trainer.specification}</p>
                        <p className="p_Trainers"><img src="/experience.svg" className="p_img_Trainers"/>{trainer.experience}</p>
                        <p className="p_Trainers"><img src="/description.svg" className="p_img_Trainers"/>{trainer.description}</p>
                        <button className="button_Trainers" onClick={() => back(!front)}>More details</button>
                    </div>
                </section>
                ))}
            </div>
        </div>
    )
}