import "./Contacts.css"
import dictionary from "../Dictionary.jsx";
export default function Contacts({lang ,openLog}) {
    return (
        <div>
        <img className="imgContacts" src="/background_Contacts.png"/>
        <section className="mainTextBlockContacts">
            <div className="TextBlock_1_Contacts">
                <h2 className="h2_Contacts">{dictionary[lang].VisitUs}</h2>
                <p className="p_Contacts">{dictionary[lang].Address}</p>
                <p className="p_Contacts">{dictionary[lang].OpeningHours}</p>
            </div>
            <div className="TextBlock_2_Contacts">
                <h2 className="h2_Contacts">{dictionary[lang].ContactUs}</h2>
                <p className="p_Contacts">{dictionary[lang].TelephoneNumber}</p>
                <p className="p_Contacts"><strong className="strong_Contacts">Email:</strong> info@titangym.ua</p>
            </div>
            <div className="TextBlock_3_Contacts">
                <p className="p_Contacts">{dictionary[lang].textBlock_3_1}</p>
                <p className="p_Contacts">{dictionary[lang].textBlock_3_2}</p>
                <button className="button_Contacts" onClick={openLog} >{dictionary[lang].BookAWorkOut}</button>
            </div>
        </section>
        </div>
    )
}