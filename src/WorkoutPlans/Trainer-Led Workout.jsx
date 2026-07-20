import "./Trainer-Led Workout.css"
import dictionary from "../Dictionary.jsx";
export default function TrainerLedWorkout({lang,openLog}) {
    const TrainerLed = [
        {
            id:1,
            img:<img src="/WorkoutDuration.svg" className="img_smoll"/>,
            name: dictionary[lang].name1,
            description:dictionary[lang].description1,
        },
        {
            id:2,
            img:<img src="/CustomizedGuidance.svg" className="img_smoll"/>,
            name:dictionary[lang].name2,
            description:dictionary[lang].description2,
        },
        {
            id:3,
            img:<img src="/ProperTechnique.svg" className="img_smoll"/>,
            name:dictionary[lang].name3,
            description:dictionary[lang].description3,
        },
        {
            id:4,
            img:<img src="/Motivation.svg" className="img_smoll"/>,
            name:dictionary[lang].name4,
            description:dictionary[lang].description4,
        },
        {
            id:5,
            img:<img src="/Support.svg" className="img_smoll"/>,
            name:dictionary[lang].name5,
            description:dictionary[lang].description5,
        },
        {
            img:<img src="/PreparationTips.svg" className="img_smoll"/>,
            id:6,
            name:dictionary[lang].name6,
            description:dictionary[lang].description6,
        },
    ]
    return (
      <div className="background">
       <div className="Main_block">
            <section>
                <h1 className="h1_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].WorkoutPlans}</h1>-
                <h2 className="h2_TrainerLedWorkout_SelfGuidedWorkout">{dictionary[lang].TrainerLedWorkout}</h2>
                <div className="block_card">
                {TrainerLed.map((card) => (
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
              <img src="/TrainerLedWorkout.png" className="img"/>
            </section>
        </div>
      </div>
    )
}