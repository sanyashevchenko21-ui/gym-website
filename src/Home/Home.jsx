import './Home.css'
import dictionary from "../Dictionary.jsx";
import {LogIn} from "../LogIn/LogIn.jsx";
import {useState} from "react";
export default function Home({lang, openLog}){
    return (
        <div>
            <div className="blockImgGym1">
            <h1 className="Welcome">{dictionary[lang].WelcomeToTheTITANFamily}</h1>
            <img src="/imgGym1(2).png" className="imgGym1 photoBlock"/>
            </div>
            <div className="blockImgGym2">
            <img src="/blackBackG.png" />
                <h1 className="text_1_InImgGym2">{dictionary[lang].TitanGym}</h1>
                <h1 className="text_2_InImgGym2">{dictionary[lang].PushYourLimitsToday}</h1>
                <ul className="text_3_InImgGym2">
                    <li className="ULBlock">
                        <img src="/UL1.png" className="UL"/>
                        <h2 className="textLI">{dictionary[lang].ProfessionalEquipment}</h2>
                    </li>
                    <li className="ULBlock">
                        <img src="/UL2.png" className="UL"/>
                        <h2 className="textLI">{dictionary[lang].GroupTraining}</h2>
                    </li>
                    <li className="ULBlock">
                        <img src="/UL3.png" className="UL"/>
                        <h2 className="textLI">{dictionary[lang].PersonalCoaching}</h2>
                    </li>
                </ul>
                <button onClick={openLog} className="text_4_InImgGym2">{dictionary[lang].StartToday}</button>
            </div>
{/*3*/}
            <div className="blockImgGym3">
                <img src="/blackBackG.png"/>
                <h1 className="text_1_InImgGym3">{dictionary[lang].ChooseYourDirection}</h1>
                <section className="block3Card1">
                    <h3 className="h3_block3Card">{dictionary[lang].GYM}</h3>
                <p className="p_block3Card">{dictionary[lang].TextCard1}</p>
                </section>
                <section className="block3Card2">
                    <h3 className="h3_block3Card">{dictionary[lang].CrossfitFunctional}</h3>
                    <p className="p_block3Card">{dictionary[lang].TextCard2}</p>
                </section>
                <section className="block3Card3">
                    <h3 className="h3_block3Card">{dictionary[lang].GroupPrograms}</h3>
                    <p className="p_block3Card">{dictionary[lang].TextCard3}</p>
                </section>
                <section className="block3Card4">
                    <h3 className="h3_block3Card">{dictionary[lang].MartialArts}</h3>
                    <p className="p_block3Card">{dictionary[lang].TextCard4}</p>
                </section>
            </div>
{/*4*/}
                <div className="blockImgGym4">
                    <img src="/block4.png" className="Img1Block4"/>
                    <h1 className="text_1_InImgGym4">{dictionary[lang].PricesAndMemberships}</h1>
                    <section className="block4Card1">
                        <h3 className="h3_block4Card">{dictionary[lang].Basic}</h3>
                        <hr/>
                        <p className="p_block4Card padding1ForPrice">{dictionary[lang].BasicPoint1}<br/>{dictionary[lang].BasicPoint2}<br/>{dictionary[lang].BasicPoint3}</p>
                        <div className="flexForPrise_block4Card">
                            <p className="price_block4Card">80 $</p>
                            <p className="priceMonth_block4Card">/ {dictionary[lang].Monthly}</p>
                        </div>
                        <button onClick={openLog} className="block4Button">{dictionary[lang].Buy}</button>
                    </section>
                    <section className="block4Card2">
                        <h3 className="h3_block4Card">{dictionary[lang].Standard}</h3>
                        <hr/>
                        <p className="p_block4Card paddingForPrice">{dictionary[lang].StandardPoint1}<br/>{dictionary[lang].StandardPoint2}<br/>{dictionary[lang].StandardPoint3}<br/>{dictionary[lang].StandardPoint4}</p>
                        <div className="flexForPrise_block4Card">
                            <p className="price_block4Card">200 $</p>
                            <p className="priceMonth_block4Card">/ 67 $ {dictionary[lang].Monthly}</p>
                        </div>
                        <button onClick={openLog} className="block4Button">{dictionary[lang].Buy}</button>
                    </section>
                    <section className="block4Card3">
                        <h3 className="h3_block4Card">{dictionary[lang].Unlimited}</h3>
                        <hr/>
                        <p className="p_block4Card paddingForPrice">{dictionary[lang].UnlimitedPoint1}<br/>{dictionary[lang].UnlimitedPoint2}<br/>{dictionary[lang].UnlimitedPoint3}<br/>{dictionary[lang].UnlimitedPoint4}</p>
                        <div className="flexForPrise_block4Card">
                        <p className="price_block4Card">540 $</p>
                        <p className="priceMonth_block4Card">/ 45 $ {dictionary[lang].Monthly}</p>
                        </div>
                        <button onClick={openLog} className="block4Button">{dictionary[lang].Buy}</button>
                    </section>
                </div>



        </div>
    )
}