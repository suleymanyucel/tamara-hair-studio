import { useEffect, useRef, useState } from "react";

const WHATSAPP = "https://wa.me/38349667708";
const INSTAGRAM = "https://www.instagram.com/tamarahairstudio1?igsh=MThxN2Y5NWh1bnh3dQ==";
const TIKTOK = "https://www.tiktok.com/@tamarahairstdio?_r=1&_t=ZP-960ShlT7paY";
const FACEBOOK = "https://www.facebook.com/share/1HbBMF11Zt/?mibextid=wwXIfr";
const MAPS_LINK = "https://www.google.com/maps?q=42.66179275512695,21.159759521484375&z=17&hl=tr";
const MAPS_EMBED = "https://www.google.com/maps?q=42.66179275512695,21.159759521484375&z=17&output=embed";

const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbz7yW8gN45FAnMy-Xh0JLI6Et7CxGgAwO_ixP2XVRQTGZcEqC-taymPrGVrMZhTxYD-/exec";

const services = [
  { no: "01", name: "Ombre", en: "Soft and elegant color transitions.", al: "Kalime të buta dhe elegante ngjyrash.", tr: "Yumuşak ve zarif renk geçişleri." },
  { no: "02", name: "Röfle", en: "Bright highlights with depth and movement.", al: "Refle me shkëlqim dhe dimension.", tr: "Parlaklık ve derinlik katan röfle." },
  { no: "03", name: "Boya", en: "Full color, root touch-up and custom tone design.", al: "Ngjyrosje e plotë, rrënjë dhe dizajn personal.", tr: "Tam boya, dip boya ve özel renk tasarımı." },
  { no: "04", name: "Extension", en: "Longer, fuller and natural-looking hair.", al: "Flokë më të gjatë, më të dendur dhe natyralë.", tr: "Daha uzun, hacimli ve doğal görünen saçlar." },
  { no: "05", name: "Keratin", en: "Smooth, shiny and healthier-looking hair.", al: "Flokë më të butë dhe me shkëlqim.", tr: "Daha parlak ve sağlıklı görünen saçlar." },
  { no: "06", name: "Kesim", en: "Modern haircut based on your personal style.", al: "Prerje moderne sipas stilit tuaj.", tr: "Tarzınıza uygun modern saç kesimi." },
  { no: "07", name: "Fön", wide: true, en: "Professional blow-dry for daily elegance and special occasions.", al: "Fön profesional për përditshmëri dhe raste speciale.", tr: "Günlük şıklık ve özel günler için profesyonel fön." },
];


const gallery = [
  { type: "image", src: "ChatGPT Image 8 May 2026 22_24_27.png", open: "ChatGPT Image 8 May 2026 22_24_27.png", title: "Ombre", text: "Luxury color transition" },
  { type: "image", src: "rofle.JPEG", open: "rofle.JPEG", title: "Röfle", text: "Elegant highlights" },
  { type: "image", src: "boya.png", open: "boya.png", title: "boya", text: "Premium color work" },
  { type: "image", src: "extension.JPEG", open: "extension.JPEG", title: "extention", text: "Smooth & shiny finish" },
  { type: "video", src: "before.mp4", open: "before.mp4", title: "Video", text: "Transformation process" },
  { type: "video", src: "after.mp4", open: "after.mp4", title: "Video", text: "Final look" },
];

const transformations = [
  ["befor1.JPEG", "after1.JPEG"],
  ["before2.JPEG", "after2.JPEG"],
  ["before3.JPEG", "after3.JPEG"],
  ["before4.JPEG", "after4.JPEG"],
];

const reviews = [
  "“Amazing result, very professional and elegant service.”",
  "“The color looks natural, soft and exactly how I wanted.”",
  "“Beautiful salon, clean work and premium feeling.”",
];

function Socials() {
  return (
    <>
      <a href={INSTAGRAM} target="_blank"><i className="fa-brands fa-instagram"></i></a>
      <a href={TIKTOK} target="_blank"><i className="fa-brands fa-tiktok"></i></a>
      <a href={FACEBOOK} target="_blank"><i className="fa-brands fa-facebook-f"></i></a>
    </>
  );
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [media, setMedia] = useState(null);
  const [formMessage, setFormMessage] = useState("");
  const formRef = useRef(null);


  const t = (texts) => texts[lang] || texts.en;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const openMedia = (type, src) => setMedia({ type, src });
  const closeMedia = () => setMedia(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = formRef.current;

    const formData = {
      name: form.name.value,
      phone: form.phone.value,
      service: form.service.value,
      date: form.date.value,
      time: form.time.value,
      message: form.message.value,
    };

    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setFormMessage("Appointment request sent successfully.");
      form.reset();
    } catch (error) {
      setFormMessage("Connection error.");
    }
  };

  return (
    <>
      <header className="navbar">
        <a href="#" className="logo"><span>Tamara</span> Hair Studio</a>

        <nav className="nav-links">
          <a href="#services">{t({ en: "Services", al: "Shërbimet", tr: "Hizmetler" })}</a>
          <a href="#gallery">{t({ en: "Gallery", al: "Galeria", tr: "Galeri" })}</a>
          <a href="#shop">{t({ en: "Shop", al: "Dyqani", tr: "Mağaza" })}</a>
          <a href="#contact">{t({ en: "Contact", al: "Kontakti", tr: "İletişim" })}</a>
        </nav>

        <div className="nav-right">
          <a href={WHATSAPP} target="_blank" className="nav-book">
            Book Now
          </a>
          <div className="socials">
            <Socials />
          </div>

          <div className="lang">
            {["en", "al", "tr"].map((code) => (
              <button
                key={code}
                className={lang === code ? "active" : undefined}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            {t({ en: "Luxury Hair Salon in Prishtina", al: "Sallon luksoz flokësh në Prishtinë", tr: "Prishtina’da lüks kuaför salonu" })}
          </span>

          <h1>
            {t({ en: "Where elegance meets beautiful hair.", al: "Aty ku eleganca takohet me flokët e bukur.", tr: "Zarafetin güzel saçlarla buluşturuyoruz." })}
          </h1>

          <p>
            {t({
              en: "Premium hair coloring, extensions, keratin care and styling services designed to make every client feel confident and elegant.",
              al: "Shërbime premium për ngjyrosje, extension, keratin dhe stilim flokësh për një pamje elegante.",
              tr: "Her müşterinin kendini özgüvenli ve zarif hissetmesi için premium saç boyama, extension, keratin ve şekillendirme hizmetleri.",
            })}
          </p>

          <div className="hero-actions">
            <a href={WHATSAPP} target="_blank" className="btn btn-dark">
              {t({ en: "Book Appointment", al: "Rezervo Termin", tr: "Randevu Al" })}
            </a>
            <a href="#gallery" className="btn btn-light">
              {t({ en: "View Our Work", al: "Shiko Punët Tona", tr: "Çalışmalarımızı Gör" })}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image">
            <img src="E236548A-C7D3-4BD4-896D-AF9E028FAAE4.PNG" alt="Tamara Hair Studio Salon" />
            <div className="hero-image-badge">
              <span>Premium Salon</span>
              <strong>Tamara Hair Studio</strong>
            </div>
          </div>
          <a href={WHATSAPP} target="_blank" className="floating-card booking-card">
            <i className="fa-brands fa-whatsapp"></i>
            <div>
              <strong>{t({ en: "Book Now", al: "Rezervo Tani", tr: "Hemen Randevu Al" })}</strong>
              <span>{t({ en: "Fast appointment on WhatsApp", al: "Termin i shpejtë në WhatsApp", tr: "WhatsApp ile hızlı randevu" })}</span>
            </div>
            <small>{t({ en: "Tap to message", al: "Prek për mesazh", tr: "Mesaj için dokun" })}</small>
          </a>
        </div>
      </section>

      <section id="services" className="section">
        <div className="section-head">
          <span className="eyebrow">{t({ en: "Signature Services", al: "Shërbimet Kryesore", tr: "Öne Çıkan Hizmetler" })}</span>
          <h2>{t({ en: "Luxury hair services for every style.", al: "Shërbime luksoze flokësh për çdo stil.", tr: "Her tarza özel lüks saç hizmetleri." })}</h2>
        </div>

        <div className="services-grid">
          {services.map((s) => (
            <article key={s.no} className={s.wide ? "service-card wide" : "service-card"}>
              <span>{s.no}</span>
              <h3>{s.name}</h3>
              <p>{t(s)}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="gallery" className="section gallery-section">
        <div className="section-head">
          <span className="eyebrow">{t({ en: "Real Results", al: "Rezultate Reale", tr: "Gerçek Sonuçlar" })}</span>
          <h2>{t({ en: "Our Work & Transformations", al: "Punët dhe transformimet tona", tr: "Çalışmalarımız ve dönüşümler" })}</h2>
        </div>

        <div className="gallery-grid">
          {gallery.map((item) => (
            <div key={item.src} className="gallery-item" onClick={() => openMedia(item.type, item.open)}>
              {item.type === "image" ? (
                <img src={item.src} alt="Hair result" />
              ) : (
                <video src={item.src} muted></video>
              )}
              <div className="gallery-overlay"><span>{item.title}</span><p>{item.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="before-after-section">
        <div className="section-head">
          <span className="eyebrow">Before / After</span>
          <h2>Luxury Transformations</h2>
          <p>Real premium transformations from Tamara Hair Studio.</p>
        </div>

        <div className="transformations-slider">
          {transformations.map(([before, after]) => (
            <div key={before} className="transformation-item">
              <div className="before-after-card premium-card">
                <div>
                  <img src={before} />
                  <span>Before</span>
                </div>
                <div>
                  <img src={after} />
                  <span>After</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="reviews-section">
        <div className="section-head">
          <span className="eyebrow">Client Love</span>
          <h2>What Clients Say</h2>
        </div>

        <div className="reviews-grid">
          {reviews.map((text) => (
            <div key={text} className="review-card">
              <div className="stars">★★★★★</div>
              <p>{text}</p>
              <strong>Client Review</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-section" id="booking">
        <div className="booking-box">
          <div className="booking-content">
            <span className="eyebrow">Luxury Booking</span>
            <h2>Reserve Your Appointment</h2>
            <p>Fill out the form below and Tamara Hair Studio will contact you shortly.</p>
          </div>

          <form className="booking-form" ref={formRef} onSubmit={handleSubmit}>
            <input type="text" name="name" placeholder="Full Name" required />
            <input type="tel" name="phone" placeholder="Phone Number" required />

            <select name="service" required defaultValue="">
              <option value="">Choose Service</option>
              <option>Ombre</option>
              <option>Röfle</option>
              <option>Hair Coloring</option>
              <option>Extension</option>
              <option>Keratin</option>
              <option>Hair Cut</option>
              <option>Blow Dry</option>
            </select>

            <input type="date" name="date" required />
            <input type="time" name="time" required />

            <textarea name="message" placeholder="Additional Notes"></textarea>

            <button type="submit">Book Appointment</button>

            <p className="form-message">{formMessage}</p>
          </form>
        </div>
      </section>

      <section className="business-section">
        <div className="business-card">
          <span className="eyebrow">Visit & Book</span>
          <h2>Ready for your new look?</h2>
          <p>Contact Tamara Hair Studio for appointments, service details and location.</p>

          <div className="business-actions">
            <a href={WHATSAPP} target="_blank" className="btn btn-dark">WhatsApp Booking</a>
            <a href={MAPS_LINK} target="_blank" className="btn btn-light">Open Location</a>
          </div>
        </div>

        <div className="hours-card">
          <h3>Opening Hours</h3>
          <p><strong>Monday - Saturday</strong><span>09:00 - 19:00</span></p>
          <p><strong>Sunday</strong><span>Closed</span></p>
        </div>
      </section>

      <section id="shop" className="shop">
        <div className="shop-inner">
          <span className="eyebrow">{t({ en: "Coming Soon", al: "Së Shpejti", tr: "Yakında" })}</span>
          <h2>{t({ en: "Professional hair care products.", al: "Produkte profesionale për kujdesin e flokëve.", tr: "Profesyonel saç bakım ürünleri." })}</h2>
          <p>
            {t({
              en: "The shop section is ready for future product sales, care sets and salon recommendations.",
              al: "Seksioni i dyqanit është gati për shitje produktesh dhe rekomandime.",
              tr: "Mağaza bölümü gelecekte ürün satışı ve salon önerileri için hazırlandı.",
            })}
          </p>
          <button disabled>{t({ en: "Shop Coming Soon", al: "Dyqani Së Shpejti", tr: "Mağaza Yakında" })}</button>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="section-head">
          <span className="eyebrow">{t({ en: "Visit Us", al: "Na Vizitoni", tr: "Bizi Ziyaret Edin" })}</span>
          <h2>Tamara Hair Studio</h2>
          <p>Prishtina, Kosovo</p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3>{t({ en: "Book your appointment", al: "Rezervo terminin", tr: "Randevunuzu alın" })}</h3>
            <p>
              {t({
                en: "Send us a message on WhatsApp for service details and available times.",
                al: "Na shkruani në WhatsApp për detaje dhe termine.",
                tr: "Hizmet detayları ve uygun saatler için WhatsApp’tan bize yazın.",
              })}
            </p>

            <a href={WHATSAPP} target="_blank" className="btn btn-dark">
              {t({ en: "Message Now", al: "Shkruaj Tani", tr: "Hemen Yaz" })}
            </a>

            <a href={MAPS_LINK} target="_blank" className="btn btn-light map-btn">
              {t({ en: "Open Location", al: "Hap Lokacionin", tr: "Konumu Aç" })}
            </a>
          </div>

          <iframe
            src={MAPS_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <footer>
        <div className="footer-logo">Tamara Hair Studio</div>

        <div className="footer-socials">
          <Socials />
        </div>

        <p>© 2026 Tamara Hair Studio. All rights reserved.</p>
      </footer>

      <div id="mediaModal" className={media ? "media-modal active" : "media-modal"} onClick={closeMedia}>
        <button className="close-modal">&times;</button>
        <div id="modalContent" className="modal-content">
          {media?.type === "image" && <img src={media.src} alt="Tamara Hair Studio result" />}
          {media?.type === "video" && (
            <video className="luxury-video" src={media.src} controls autoPlay playsInline></video>
          )}
        </div>
      </div>
    </>
  );
}
