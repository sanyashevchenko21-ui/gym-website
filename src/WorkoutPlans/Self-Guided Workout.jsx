import "./Trainer-Led Workout.css"
import dictionary from "../Dictionary.jsx";
export default function SelfLedWorkout({lang,openLog}) {
    const SelfLed = [
        {
            id:1,
            img:<img src="/WorkoutDuration.svg" className="img_smoll"/>,
            name: dictionary[lang].name1_Self,
            description:dictionary[lang].description1_Self,
        },
        {
            id:2,
            img:<img src="/CustomizedGuidance.svg" className="img_smoll"/>,
            name:dictionary[lang].name2_Self,
            description:dictionary[lang].description2_Self,
        },
        {
            id:3,
            img:<img src="/ProperTechnique.svg" className="img_smoll"/>,
            name:dictionary[lang].name3_Self,
            description:dictionary[lang].description3_Self,
        },
        {
            id:4,
            img:<img src="/Motivation.svg" className="img_smoll"/>,
            name:dictionary[lang].name4_Self,
            description:dictionary[lang].description4_Self,
        },
        {
            id:5,
            img:<img src="/Support.svg" className="img_smoll"/>,
            name:dictionary[lang].name5_Self,
            description:dictionary[lang].description5_Self,
        },
        {
            img:<img src="/PreparationTips.svg" className="img_smoll"/>,
            id:6,
            name:dictionary[lang].name6_Self,
            description:dictionary[lang].description6_Self,
        },
    ]
    return (
        <div className="background">
            <div className="Main_block">
                <section>
                    <h1 className="h1_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].WorkoutPlans}</h1>-
                    <h2 className="h2_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].SelfLedWorkout}</h2>
                    <div className="block_card">
                        {SelfLed.map((card) => (
                            <div className="card_TrainerLedWorkout_SelfGuidedWorkout">
                                <div key={card.id}>
                                    <figure className="img_inCard">{card.img}</figure>
                                    <h3 className="h3_TrainerLedWorkout_SelfGuidedWorkout">{card.name}</h3>
                                    <p className="p_TrainerLedWorkout_SelfGuidedWorkout">{card.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="button" onClick={openLog}>{dictionary[lang].BookAWorkout}</button>
                </section>
                <section className="section_img">
                    <p className="p2_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].Text}</p>
                    <img src="/SelfLedWorkout.png" className="img"/>
                </section>
            </div>
        </div>
    )
}