import { useState, useRef } from "react";
import { FaPhoneAlt, FaWhatsapp, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import "./FillersSection.css";
import FillersTypeSection from "./FillersTypeSection";
import ContactSection from "./ContactSection";
import body from "../images/13.jpg";
// import bodyImage from "../images/15.jpg";
import before1 from "../images/1.jpg";
import after1 from "../images/2.jpg";
import before2 from "../images/3.jpg";
import after2 from "../images/4.jpg";
import before3 from "../images/5.jpg";
import after3 from "../images/6.jpg";
import before4 from "../images/7.jpg";
import after4 from "../images/8.jpg";
import before5 from "../images/11.jpg";
import after5 from "../images/12.jpg";
import before6 from "../images/9.jpg";
import after6 from "../images/10.jpg";
import consultationImg from "../images/22.jpg";
import planImg from "../images/23.jpg";
import sessionImg from "../images/24.jpg";
import recoveryImg from "../images/25.jpg";
import followupImg from "../images/26.jpg";
import followdownImg from "../images/27.jpg";
import eximiaImage from "../images/21.jpg";

// Separate BeforeAfterSlider component to handle individual sliders
function BeforeAfterSlider({ beforeImage, afterImage }) {
    const containerRef = useRef(null);
    const [sliderPos, setSliderPos] = useState(50);

    const handleMove = (e) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        let posX = ((e.clientX - rect.left) / rect.width) * 100;
        posX = Math.max(0, Math.min(100, posX));
        setSliderPos(posX);
    };

    return (
        <div
            className="ba-slider-container"
            ref={containerRef}
            onMouseMove={(e) => e.buttons === 1 && handleMove(e)}
            onMouseDown={handleMove}
            onTouchMove={(e) => handleMove({ clientX: e.touches[0].clientX })}
        >
            <img src={afterImage} alt="After" className="ba-image" />
            <div className="ba-before-wrapper" style={{ width: `${sliderPos}%` }}>
                <img src={beforeImage} alt="Before" className="ba-image" />
            </div>
            <div className="ba-slider-handle" style={{ left: `${sliderPos}%` }}>
                <div className="ba-handle-circle">
                    <span className="ba-arrow ba-left-arrow">❮</span>
                    <span className="ba-arrow ba-right-arrow">❯</span>
                </div>
            </div>
        </div>
    );
}

export default function FillersSection() {
    const [activeIndex, setActiveIndex] = useState(null);
    const [startIndex, setStartIndex] = useState(0);
    const visibleCards = 3;

    const steps = [
        {
            id: 1,
            title: "Personalized Consultation",
            description:
                "We start with a detailed consultation where our specialist understands your goals, skin type, and concerns to create a treatment plan tailored just for you.",
            image: consultationImg,
        },
        {
            id: 2,
            title: "Treatment Planning",
            description:
                "Our doctor explains the best filler options, expected results, and areas to target, ensuring you feel confident and informed before starting.",
            image: planImg,
        },
        {
            id: 3,
            title: "Skin Preparation",
            description:
                "The treatment area is gently cleaned, and a numbing cream is applied to ensure your comfort throughout the procedure.",
            image: sessionImg,
        },
        {
            id: 4,
            title: "Precise Filler Injection",
            description:
                "Using advanced techniques, our expert carefully injects the fillers to restore volume, smooth lines, and enhance your natural features.",
            image: recoveryImg,
        },
        {
            id: 5,
            title: "Immediate Results Check",
            description:
                "We review the results instantly, making small adjustments if needed, so you leave the clinic with a balanced and refreshed look.",
            image: followupImg,
        },
         {
            id: 6,
            title: "Aftercare & Guidance",
            description:
                "Our team provides aftercare tips and support to help you maintain results and enjoy long-lasting, natural beauty.",
            image: followdownImg,
        },
    ];

    const sliderData = [
        {
            before: before1,
            after: after1,
        },
        {
            before: before2,
            after: after2,
        },
        {
            before: before3,
            after: after3,
        },
        {
            before: before4,
            after: after4,
        },
        {
            before: before5,
            after: after5,
        },
        {
            before: before6,
            after: after6,
        },
    ];

    const faqs = [
        {
            question: "What are dermal fillers?",
            answer:
                "Dermal fillers are injectable treatments made of hyaluronic acid or similar substances that restore volume, smooth wrinkles, and contour facial features. They’re safe, effective, and deliver natural, youthful results at Rama Care Polyclinic.",
        },
        {
            question: "Are filler treatments safe?",
            answer:
                "Yes, when performed by certified specialists, fillers are very safe. At Rama Care Polyclinic, we use FDA-approved fillers and advanced techniques to ensure maximum safety, comfort, and long-lasting, natural-looking enhancements for our patients.",
        },
        {
            question: "How long do fillers last?",
            answer:
                "The results of fillers typically last between 6 to 18 months, depending on the treatment area and filler type used. Maintenance sessions can extend results, keeping your look fresh and youthful.",
        },
        {
            question: "Do filler injections hurt?",
            answer:
                "Discomfort is minimal. We apply numbing cream before treatment, and most fillers contain lidocaine for added comfort. Patients usually describe the feeling as mild pinching rather than painful injections.",
        },
        {
            question: "Can fillers look natural?",
            answer:
                "Yes! At Rama Care Polyclinic, our philosophy is subtle enhancement. Our doctors focus on balanced results that highlight your natural beauty, avoiding overfilled or unnatural appearances while delivering fresh, refined facial contours.",
        },
        {
            question: "What areas can be treated with fillers?",
            answer:
                "Fillers are versatile and can enhance many areas including lips, cheeks, chin, jawline, under-eyes, smile lines, marionette lines, and nose reshaping. We also offer full-face filler rejuvenation for complete harmony.",
        },
        {
            question: "Is there any downtime after fillers?",
            answer:
                "Most patients resume daily activities immediately after treatment. Minor swelling or bruising may occur, but it resolves within days. Our team provides aftercare guidance for a smooth, comfortable recovery process.",
        },
        {
            question: "How soon will I see results?",
            answer:
                "You’ll notice visible results instantly after treatment, with improvements continuing as swelling settles. Final results are usually seen within one to two weeks, leaving you looking refreshed and naturally youthful.",
        },
        {
            question: "Can fillers be combined with Botox?",
            answer:
                "Yes, fillers and Botox are often combined for complete facial rejuvenation. Fillers restore volume, while Botox smooths wrinkles. At Rama Care Polyclinic, we design customized plans for your unique needs and goals.",
        },
        {
            question: "Are filler treatments permanent?",
            answer:
                "No, fillers are temporary solutions that gradually dissolve and are absorbed by the body. This makes them safe, flexible, and adjustable, giving you freedom to refine or maintain your results.",
        },
        {
            question: "Who is a good candidate for fillers?",
            answer:
                "If you want to reduce wrinkles, restore volume, or enhance features without surgery, fillers may be right for you. Our doctors assess your goals during consultation to design personalized treatments.",
        },
        {
            question: "Why choose Rama Care Polyclinic for fillers in Dubai?",
            answer:
                "We combine medical expertise, premium FDA-approved products, and personalized care for every patient. At Rama Care Polyclinic, our goal is to deliver safe, natural, confidence-boosting filler results that exceed expectations.",
        },
    ];

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    const testimonialsData = [
        {
            name: "Aisha K.",
            role: "Patient",
            message:
                "I was nervous about getting fillers for the first time, but the doctors at RamaCare made me feel comfortable and explained everything in detail. The results were amazing—natural and exactly what I wanted.",
        },
        {
            name: "Mariam S.",
            role: "Patient",
            message:
                "My lips look fuller yet natural. Friends noticed I looked fresher but couldn’t guess I had fillers done. Highly recommend RamaCare Polyclinic.",
        },
        {
            name: "Sara L.",
            role: "Patient",
            message:
                "Professional, caring, and skilled team. I loved how they personalized the treatment to my face shape. I feel younger and more confident.",
        },
         {
            name: "Aisha K.",
            role: "Patient",
            message:
                "I was nervous about getting fillers for the first time, but the doctors at RamaCare made me feel comfortable and explained everything in detail. The results were amazing—natural and exactly what I wanted.",
        },
        {
            name: "Mariam S.",
            role: "Patient",
            message:
                "My lips look fuller yet natural. Friends noticed I looked fresher but couldn’t guess I had fillers done. Highly recommend RamaCare Polyclinic.",
        },
        {
            name: "Sara L.",
            role: "Patient",
            message:
                "Professional, caring, and skilled team. I loved how they personalized the treatment to my face shape. I feel younger and more confident.",
        },
    ];

    const prevSlide = () => {
        setStartIndex((prevIndex) =>
            prevIndex === 0 ? testimonialsData.length - visibleCards : prevIndex - 1
        );
    };

    const nextSlide = () => {
        setStartIndex((prevIndex) =>
            prevIndex >= testimonialsData.length - visibleCards ? 0 : prevIndex + 1
        );
    };

    return (
        <>
            <section className="bcs-wrapper">
                <div className="bcs-container">
                    <div className="bcs-image">
                        <img src={body} alt="Body Contouring" />
                    </div>
                    <div className="bcs-text">
                        <h2 className="bcs-title">Fillers Treatments</h2>
                        <p className="bcs-description">
                            Do you dream of <strong> regaining youthful volume</strong>,
                            <strong> smoothing away fine lines</strong>, and
                            <strong> enhancing your natural facial features</strong> —without undergoing surgery?
                            At <strong> RamaCare Polyclinic</strong> in Dubai, we make it possible with our
                            <strong> state-of-the-art filler treatments</strong> designed to deliver
                            <strong> subtle</strong>, <strong> natural</strong>, and <strong> long-lasting results</strong>.
                        </p>

                        <p className="bcs-description">
                            Unlike <strong> quick fixes</strong> or <strong> temporary solutions</strong>,
                            our <strong> filler treatments</strong> are carefully crafted to
                            <strong> rejuvenate your appearance</strong> while keeping your
                            <strong> unique beauty</strong> intact. From restoring lost volume to enhancing
                            <strong> lips</strong>, <strong>cheeks</strong>, and <strong> jawlines</strong>,
                            we ensure every treatment is <strong>tailored</strong> to your
                            <strong> individual features</strong> and <strong>goals</strong>.
                        </p>

                        <p className="bcs-description">
                            At <strong>RamaCare</strong>, your <strong> safety</strong> and
                            <strong> satisfaction</strong> come first. Our <strong> certified doctors</strong>
                            use only <strong> FDA-approved dermal fillers</strong> trusted worldwide for their
                            <strong> safety</strong>, <strong> quality</strong>, and <strong> effectiveness</strong>.
                            Each session is <strong> personalized</strong>, <strong> comfortable</strong>, and
                            designed to leave you looking <strong> refreshed</strong>,
                            <strong> radiant</strong>, and <strong> confident</strong>.
                        </p>

                        <button
                            className="book-appointment-btn"
                            onClick={() =>
                                document.getElementById("contact-section").scrollIntoView({
                                    behavior: "smooth"
                                })
                            }
                        >
                            Book Appointment
                        </button>
                    </div>
                </div>
            </section>

            <FillersTypeSection />

            {/* <section className="body-contouring-section">
                <div className="body-contouring-container">
                    <div className="body-contouring-text">
                        <h2>What Are Fillers in Dubai?</h2>
                        <p>
                            <strong><span class='highlight'>Dermal fillers</span></strong> are one of the most popular <strong><span class='highlight'>non-surgical cosmetic treatments</span></strong> for restoring <strong><span class='highlight'>youthful volume</span></strong>, smoothing <strong><span class='highlight'>wrinkles</span></strong>, and enhancing <strong><span class='highlight'>facial contours</span></strong>. At <strong><span class='highlight'>RamaCare Polyclinic</span></strong> in Dubai, our expert doctors utilize <strong><span class='highlight'>advanced filler treatments</span></strong> to deliver <strong><span class='highlight'>natural-looking</span></strong>, <strong><span class='highlight'>refreshed results</span></strong> that accentuate your best features.
                        </p>

                        <p>
                            <strong><span class='highlight'>Fillers</span></strong> are <strong><span class='highlight'>gel-like substances</span></strong>—most commonly made of <strong><span class='highlight'>hyaluronic acid</span></strong>, a naturally occurring substance in the skin—that are injected beneath the surface to <strong><span class='highlight'>plump</span></strong>, <strong><span class='highlight'>lift</span></strong>, and <strong><span class='highlight'>smooth</span></strong> targeted areas. Whether you want to add <strong><span class='highlight'>volume to your cheeks</span></strong>, <strong><span class='highlight'>define your jawline</span></strong>, <strong><span class='highlight'>soften fine lines</span></strong>, or achieve <strong><span class='highlight'>fuller lips</span></strong>, fillers offer a <strong><span class='highlight'>safe</span></strong> and <strong><span class='highlight'>effective solution</span></strong> with no invasive surgery required.
                        </p>

                        <p>
                            In a city like <strong><span class='highlight'>Dubai</span></strong>, where <strong><span class='highlight'>confidence</span></strong> and <strong><span class='highlight'>appearance</span></strong> go hand-in-hand, fillers have become a <strong><span class='highlight'>go-to treatment</span></strong> for individuals looking to achieve a <strong><span class='highlight'>rejuvenated look</span></strong> with <strong><span class='highlight'>little to no downtime</span></strong>.
                        </p>
                    </div>
                    <div className="body-contouring-image">
                        <img src={bodyImage} alt="Body Contouring" />
                    </div>
                </div>
            </section> */}


            <section className="benefits-section">
                <div className="benefits-container">

                    {/* Left Side - Image */}
                    <div className="benefits-image">
                        <img src={eximiaImage} alt="Eximia Body Contouring" />
                    </div>

                    {/* Right Side - Content */}
                    <div className="benefits-content">
                        <h2>Benefits of Fillers Treatments at RamaCare Polyclinic</h2>
                        <p>
                            When you choose <strong><span class="highlight">fillers</span></strong> at
                            <strong><span class="highlight">RamaCare Polyclinic</span></strong>, you’re not just getting a treatment —
                            you’re choosing <strong><span class="highlight">expertise</span></strong>,
                            <strong><span class="highlight">safety</span></strong>, and a
                            <strong><span class="highlight">personalized approach</span></strong>.
                            Our clinic in <strong><span class="highlight">Jumeirah 1</span></strong> is known for delivering
                            <strong><span class="highlight">natural-looking results</span></strong> that
                            <strong><span class="highlight">enhance</span></strong>, not change, your appearance.
                        </p>

                        <h3>Key Benefits of Our Filler Treatments:</h3>
                        <ul class="filler-benefits">
                            <li><strong><span class="highlight">Instant Results</span></strong> – See visible improvements right after your session.</li>
                            <li><strong><span class="highlight">Natural Rejuvenation</span></strong> – Achieve smoother skin, restored volume, and youthful contours without looking “overdone.”</li>
                            <li><strong><span class="highlight">Versatile Treatment</span></strong> – Suitable for lips, cheeks, under-eye hollows, jawline contouring, and wrinkle reduction.</li>
                            <li><strong><span class="highlight">Non-Surgical & Minimally Invasive</span></strong> – No cuts, no scars, and minimal downtime compared to surgery.</li>
                            <li><strong><span class="highlight">Safe & FDA-Approved Products</span></strong> – We only use trusted, globally recognized brands.</li>
                            <li><strong><span class="highlight">Long-Lasting Effects</span></strong> – Depending on the filler, results last <strong><span class="highlight">6 months to 2 years</span></strong>.</li>
                            <li><strong><span class="highlight">Customized to You</span></strong> – Each treatment is tailored to your goals and unique facial structure.</li>
                        </ul>

                    </div>
                </div>
            </section>

            <section className="process-section">
                <h2 className="process-title">Our Process</h2>
                <div className="process-cards">
                    {steps.map((step) => (
                        <div key={step.id} className="process-card">
                            <div className="icon">
                                <img src={step.image} alt={step.title} />
                            </div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </section>


            <section className="pms-wrapper" id="about-section">
                <div className="pms-left">
                    <div className="pms-info-card">
                        <h2 className="pms-heading">Who Is It For?</h2>
                        <ul className="pms-list">
                            <li>
                                <strong><span class='highlight'>Fillers</span></strong> are suitable for men and women who want to
                                <strong><span class='highlight'>enhance their appearance</span></strong> without surgery.
                                You may benefit from fillers if you are:
                            </li>

                            <li>
                                Experiencing <strong><span class='highlight'>volume loss</span></strong> due to aging in
                                <strong><span class='highlight'>cheeks</span></strong>,
                                <strong><span class='highlight'>temples</span></strong>, or
                                <strong><span class='highlight'>under the eyes</span></strong>.
                            </li>

                            <li>
                                Wanting <strong><span class='highlight'>fuller lips</span></strong> with
                                <strong><span class='highlight'>natural shape</span></strong> and
                                <strong><span class='highlight'>definition</span></strong>.
                            </li>

                            <li>
                                Looking to reduce <strong><span class='highlight'>wrinkles</span></strong> and
                                <strong><span class='highlight'>fine lines</span></strong>, especially around the
                                <strong><span class='highlight'>mouth</span></strong>,
                                <strong><span class='highlight'>nose</span></strong>, or
                                <strong><span class='highlight'>forehead</span></strong>.
                            </li>

                            <li>
                                Interested in <strong><span class='highlight'>jawline</span></strong> or
                                <strong><span class='highlight'>chin definition</span></strong> for a
                                <strong><span class='highlight'>balanced facial profile</span></strong>.
                            </li>

                            <li>
                                Wanting a <strong><span class='highlight'>non-surgical nose reshaping</span></strong> option.
                            </li>

                            <li>
                                Seeking a <strong><span class='highlight'>refreshed</span></strong>,
                                <strong><span class='highlight'>more youthful look</span></strong> without long downtime.
                            </li>
                        </ul>
                    </div>
                    <div className="pms-info-card">
                        <h2 className="pms-heading">Where Can RamaCare Polyclinic Work for You?</h2>
                        <ul className="pms-list">
                            <li>
                                <strong><span class='highlight'>Lip Fillers</span></strong> – Enhance
                                <strong><span class='highlight'>volume</span></strong>,
                                <strong><span class='highlight'>symmetry</span></strong>, and
                                <strong><span class='highlight'>definition</span></strong>.
                            </li>

                            <li>
                                <strong><span class='highlight'>Cheek Fillers</span></strong> – Restore
                                <strong><span class='highlight'>lost volume</span></strong> and create
                                <strong><span class='highlight'>lifted contours</span></strong>.
                            </li>

                            <li>
                                <strong><span class='highlight'>Under-Eye Fillers</span></strong> – Reduce
                                <strong><span class='highlight'>dark circles</span></strong> and
                                <strong><span class='highlight'>hollows</span></strong> for a
                                <strong><span class='highlight'>well-rested appearance</span></strong>.
                            </li>

                            <li>
                                <strong><span class='highlight'>Jawline & Chin Fillers</span></strong> – Sculpt and
                                <strong><span class='highlight'>define</span></strong> your lower face for a
                                <strong><span class='highlight'>sharper profile</span></strong>.
                            </li>

                            <li>
                                <strong><span class='highlight'>Nasolabial Folds & Marionette Lines</span></strong> – Smooth
                                <strong><span class='highlight'>deep wrinkles</span></strong> around the
                                <strong><span class='highlight'>mouth</span></strong> and
                                <strong><span class='highlight'>nose</span></strong>.
                            </li>

                            <li>
                                <strong><span class='highlight'>Non-Surgical Nose Fillers</span></strong> – Correct
                                <strong><span class='highlight'>minor bumps</span></strong> or
                                <strong><span class='highlight'>shape issues</span></strong> without surgery.
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="pms-right">
                    <div className="pms-contact-list">
                        <div className="pms-contact-item">
                            <FaPhoneAlt className="pms-icon" />
                            <div>
                                <h4>Call Us</h4>
                                <p>+971 56 659 7878</p>
                            </div>
                        </div>
                        <div className="pms-contact-item">
                            <FaWhatsapp className="pms-icon" />
                            <div>
                                <h4>WhatsApp Us</h4>
                                <p>+971 56 659 7878</p>
                            </div>
                        </div>
                        <div className="pms-contact-item">
                            <FaClock className="pms-icon" />
                            <div>
                                <h4>Clinic Hours</h4>
                                <p>Mon - Sun: 10:00am to 10:00pm</p>
                            </div>
                        </div>
                        <div className="pms-contact-item">
                            <FaMapMarkerAlt className="pms-icon" />
                            <div>
                                <h4>Visit Us</h4>
                                <p><strong><span class='highlight'>Jumeirah Terrace Building</span></strong> - Jumeirah-1 Dubai</p>
                            </div>
                        </div>
                    </div>
                    <div className="pms-map">
                        <iframe
                            title="Rama Care Polyclinic Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3609.218364839726!2d55.268002!3d25.2392603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa55e21fe09dd67b1%3A0x3b8c35661422d1a4!2sRama%20Care%20Polyclinic!5e0!3m2!1sen!2sae!4v1723972800000!5m2!1sen!2sae"
                            width="100%"
                            height="650"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>                </div>
            </section>

            <section className="ba-section">
                <h2 className="ba-title">Before and After</h2>
                <div className="ba-grid">
                    {sliderData.map((item, index) => (
                        <BeforeAfterSlider
                            key={index}
                            beforeImage={item.before}
                            afterImage={item.after}
                        />
                    ))}
                </div>
            </section>

            <section className="faq-wrapper" id="faq-section">
                <h2 className="faq-title">Frequently Asked Questions</h2>
                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${activeIndex === index ? "active" : ""}`}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                            >
                                {faq.question}
                            </button>
                            <div
                                className="faq-answer"
                                style={{
                                    maxHeight: activeIndex === index ? "200px" : "0px",
                                }}
                            >
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section className="testimonials-section">
                <h2 className="testimonials-title">What Our Clients Say</h2>
                <div className="testimonials-wrapper">
                    <button className="testimonial-arrow left" onClick={prevSlide}>
                        &#8592;
                    </button>
                    <div className="testimonials-container">
                        {testimonialsData
                            .slice(startIndex, startIndex + visibleCards)
                            .map((testimonial, index) => (
                                <div className="testimonial-card" key={index}>
                                    <div className="testimonial-stars">
                                        {Array(5).fill().map((_, i) => (
                                            <span key={i} className="star">&#9733;</span> // ★
                                        ))}
                                    </div>
                                    <p className="testimonial-message">"{testimonial.message}"</p>
                                    <h3 className="testimonial-name">{testimonial.name}</h3>
                                    <span className="testimonial-role">{testimonial.role}</span>
                                </div>
                            ))}
                    </div>
                    <button className="testimonial-arrow right" onClick={nextSlide}>
                        &#8594;
                    </button>
                </div>
            </section>

            <ContactSection />
        </>
    );
}