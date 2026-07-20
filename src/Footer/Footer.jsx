import "./Footer.css"
export default function Footer() {
    return (
        <footer className="Footer">
            <ul className="Footer_list1">
                <li><a  className="links" href="https://www.instagram.com/" target="_blank"><img src="/Instagram.svg" className="img_links"/>Instagram</a></li>
                    <li><a  className="links" href="https://www.facebook.com/" target="_blank"><img src="/Facebook.svg" className="img_links"/>Facebook</a></li>
                        <li><a  className="links" href="https://www.youtube.com/" target="_blank"><img src="/Youtube.svg" className="img_links"/>YouTube</a></li>
            </ul>
            <ul className="Footer_list2">
                <a className="links_email" href="https://www.google.com/maps/search/?api=1&query=Velyka+Vasylkivska+Street,+72,+Kyiv,+Ukraine" target="_blank">Kyiv, Velyka Vasylkivska Street, 72</a>
                <a className="links_email">+380 (44) 123-4567</a>
                <a className="links_email" href="https://mail.google.com/mail/?authuser=0" target="_blank">info@titangym.ua</a>
            </ul>
        </footer>
    )
}