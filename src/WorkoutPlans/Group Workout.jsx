import "./Trainer-Led Workout.css"
import dictionary from "../Dictionary.jsx";
export default function GroupWorkout({lang,openLog}) {
    const GWorkout = [
        {
            id:1,
            img:<img src="/WorkoutDuration.svg" className="img_smoll"/>,
            name: dictionary[lang].name1_Group,
            description:dictionary[lang].description1_Group,
        },
        {
            id:2,
            img:<img src="/CustomizedGuidance.svg" className="img_smoll"/>,
            name:dictionary[lang].name2_Group,
            description:dictionary[lang].description2_Group,
        },
        {
            id:3,
            img:<img src="/ProperTechnique.svg" className="img_smoll"/>,
            name:dictionary[lang].name3_Group,
            description:dictionary[lang].description3_Group,
        },
        {
            id:4,
            img:<img src="/Motivation.svg" className="img_smoll"/>,
            name:dictionary[lang].name4_Group,
            description:dictionary[lang].description4_Group,
        },
        {
            id:5,
            img:<img src="/Support.svg" className="img_smoll"/>,
            name:dictionary[lang].name5_Group,
            description:dictionary[lang].description5_Group,
        },
        {
            img:<img src="/PreparationTips.svg" className="img_smoll"/>,
            id:6,
            name:dictionary[lang].name6_Group,
            description:dictionary[lang].description6_Group,
        },
    ]
    return (
        <div className="background">
            <div className="Main_block">
                <section>
                    <h1 className="h1_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].WorkoutPlans}</h1>-
                    <h2 className="h2_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].GroupWorkout}</h2>
                    <div className="block_card">
                        {GWorkout.map((card) => (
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
                    <img src="/GroupWorkout.png" className="img"/>
                </section>
            </div>
        </div>
    )
}