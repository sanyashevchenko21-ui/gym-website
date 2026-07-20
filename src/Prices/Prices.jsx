import "./Prices.css"
import {useState} from "react";
import dictionary from "../Dictionary.jsx";
export default function Prices({lang, openLog}){
    const[setButton,newSetButton]=useState(false)
    const MembershipArray = {
        DayTime_Monthly:29,
        DayTime_Annually:225,
        Unlimited_Monthly:40,
        Unlimited_Annually:335,
        VipTitan_Monthly:79,
        VipTitan_Annually:670,
    }
    const[click_button_1,setClick_button_1]=useState(false)
    const[click_button_2,setClick_button_2]=useState(false)
    const[click_button_3,setClick_button_3]=useState(false)
    return (
        <div className="mainBlock">
          <img src="/blackBackG.png" className="background"/>
            <h1 className="h1_Prices">{dictionary[lang].MembershipTypes}</h1>
            <p className="h1p_Prices">{dictionary[lang].NoHiddenFees}</p>
            <section className="section_Prices">
                <h2 className={!setButton ? "h2_MonthlyAnnually_1" : "h2_MonthlyAnnually_2"}>{dictionary[lang].Monthly_Price}</h2>
                <button className="button_1" onClick={() => newSetButton(!setButton)}><img src="/button_Prices.png" className={setButton ? "redCircle_2" : "redCircle_1"}/></button>
                <h2 className={setButton ? "h2_MonthlyAnnually_1" : "h2_MonthlyAnnually_2"}>{dictionary[lang].Annually_Price}</h2>
                <p className="save">{dictionary[lang].Save}</p>
            </section>


            <section className="membershipCard_1">
                <div className="typeMembership">
                    <h3 className="string_1">{dictionary[lang].DayTime_Price}</h3>
                    <div className="price_flex"><p className="string_2">{!setButton ? MembershipArray.DayTime_Monthly : MembershipArray.DayTime_Annually}</p><p className="string_2-2">$</p></div>
                    <p className="string_3">{!setButton ? dictionary[lang].PerMonth : dictionary[lang].For12Months}</p>
                    <hr className="hr_card" />
                    <p className="string_4">{dictionary[lang].Description_DayTime}</p>
                </div>
                <ul className="string_5-ul">
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_1_DayTime}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_2_DayTime}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_3_DayTime}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_4_DayTime}</li>
                </ul>
                <button className="string_6-button1" onClick={openLog}>{dictionary[lang].GetStarted}</button>
            </section>

            <section className="membershipCard_2">
                <p className="MostPopular">{dictionary[lang].MostPopular}</p>
                <div className="typeMembership">
                    <h3 className="string_1">{dictionary[lang].Unlimited_Price}</h3>
                    <div className="price_flex"><p className="string_2">{!setButton ? MembershipArray.Unlimited_Monthly : MembershipArray.Unlimited_Annually}</p><p className="string_2-2">$</p></div>
                    <p className="string_3">{!setButton ? dictionary[lang].PerMonth : dictionary[lang].For12Months}</p>
                    <hr className="hr_card" />
                    <p className="string_4">{dictionary[lang].Description_Unlimited}</p>
                </div>
                <ul className="string_5-ul">
                    <li className="li_ul"><img src="/tick_red.svg" className="li_img"/>{dictionary[lang].li_1_Unlimited}</li>
                    <li className="li_ul"><img src="/tick_red.svg" className="li_img"/>{dictionary[lang].li_2_Unlimited}</li>
                    <li className="li_ul"><img src="/tick_red.svg" className="li_img"/>{dictionary[lang].li_3_Unlimited}</li>
                    <li className="li_ul"><img src="/tick_red.svg" className="li_img"/>{dictionary[lang].li_4_Unlimited}</li>
                </ul>
                <button className="string_6-button2" onClick={openLog}>{dictionary[lang].GetStarted}</button>
            </section>

            <section className="membershipCard_3">
                <div className="typeMembership">
                    <h3 className="string_1"> {dictionary[lang].VipTitan_Price}</h3>
                    <div className="price_flex"><p className="string_2">{!setButton ? MembershipArray.VipTitan_Monthly : MembershipArray.VipTitan_Annually}</p><p className="string_2-2">$</p></div>
                    <p className="string_3">{!setButton ? dictionary[lang].PerMonth : dictionary[lang].For12Months}</p>
                    <hr className="hr_card" />
                    <p className="string_4">{dictionary[lang].Description_VipTitan}</p>
                </div>
                <ul className="string_5-ul">
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_1_VipTitan}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_2_VipTitan}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_3_VipTitan}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_4_VipTitan}</li>
                    <li className="li_ul"><img src="/tick.svg" className="li_img"/>{dictionary[lang].li_5_VipTitan}</li>
                </ul>
                <button className="string_6-button3" onClick={openLog}>{dictionary[lang].GetStarted}</button>
            </section>

            <section className="section_Questions">
                <hr className="hr_Price" />
                <h1 className="h1_Questions">{dictionary[lang].AskedQuestions}</h1>
                <div className="flexBox_Question">
                <button className={click_button_1 ? "buton_Questions_T" : "buton_Questions_F"}
                        onClick={() => setClick_button_1(!click_button_1)} onBlur={() => setClick_button_1(false)}>
                    {dictionary[lang].Question_1}
                    <p className={click_button_1 ? "hiden_text_T" : "hiden_text_F"}>{dictionary[lang].Question_1_answer}</p>
                    <img src="/angleSmallDown.svg" className={!click_button_1 ? "angleSmallDown" : "angleSmallUp"}/>
                </button>

                <button className={click_button_2 ? "buton_Questions_T" : "buton_Questions_F"}
                        onClick={() => setClick_button_2(!click_button_2)} onBlur={() => setClick_button_2(false)}>
                    {dictionary[lang].Question_2}
                    <p className={click_button_2 ? "hiden_text_T" : "hiden_text_F"}>{dictionary[lang].Question_2_answer}</p>
                    <img src="/angleSmallDown.svg" className={!click_button_2 ? "angleSmallDown" : "angleSmallUp"}/>
                </button>

                <button className={click_button_3 ? "buton_Questions_T" : "buton_Questions_F"}
                        onClick={() => setClick_button_3(!click_button_3)} onBlur={() => setClick_button_3(false)}>
                    {dictionary[lang].Question_3}
                    <p className={click_button_3 ? "hiden_text_T" : "hiden_text_F"}>{dictionary[lang].Question_3_answer}</p>
                    <img src="/angleSmallDown.svg" className={!click_button_3 ? "angleSmallDown" : "angleSmallUp"}/>
                </button>
                </div>
            </section>
        </div>
    )
}