import "./FillersTypeSection.css";
import lipFillers from "../images/29.jpeg";
import cheekFillers from "../images/30.jpeg";
import underEye from "../images/31.jpeg";
import jawline from "../images/32.jpeg";
import chin from "../images/33.jpeg";
import nasolabial from "../images/34.jpeg";
import marionette from "../images/35.jpeg";
import nose from "../images/36.jpeg";
import fullFace from "../images/37.jpeg";
import Butt from "../images/38.jpeg";
import Bikini  from "../images/39.jpeg";

const fillers = [
  {
    id: 1,
    title: "Lip Fillers",
    img: lipFillers,
    points: [
      "Enhance lip volume, definition, and symmetry.",
      "Achieve naturally plump and well-contoured lips.",
    ],
  },
  {
    id: 2,
    title: "Cheek Fillers",
    img: cheekFillers,
    points: [
      "Restore volume to sunken cheeks.",
      "Lift and contour the mid-face for youthfulness.",
    ],
  },
  {
    id: 3,
    title: "Under-Eye Fillers",
    img: underEye,
    points: [
      "Reduce hollowness, dark circles, and tired-looking eyes.",
      "Smooth under-eye depressions for a fresh look.",
    ],
  },
  {
    id: 4,
    title: "Jawline Contouring",
    img: jawline,
    points: [
      "Define and sharpen the jawline.",
      "Create a structured, balanced profile.",
    ],
  },
  {
    id: 5,
    title: "Chin Fillers",
    img: chin,
    points: [
      "Enhance chin projection and proportions.",
      "Correct a weak or recessed chin.",
    ],
  },
  {
    id: 6,
    title: "Nasolabial Fold Fillers",
    img: nasolabial,
    points: [
      "Smooth deep creases around nose and mouth.",
      "Reduce visible signs of aging.",
    ],
  },
  {
    id: 7,
    title: "Marionette Line Fillers",
    img: marionette,
    points: [
      "Reduce lines from mouth corners to chin.",
      "Achieve a smoother, lifted look.",
    ],
  },
  {
    id: 8,
    title: "Non-Surgical Nose Reshaping",
    img: nose,
    points: [
      "Improve nose shape and symmetry without surgery.",
      "Correct bumps, dips, or irregularities.",
    ],
  },
  {
    id: 9,
    title: "Full Face Rejuvenation",
    img: fullFace,
    points: [
      "Customized filler combination for facial balance.",
      "Targets multiple areas for harmony and youthfulness.",
    ],
  },
  {
    id: 10,
    title: "Butt Fillers",
    img: Butt ,
    points: [
      "Enhance shape and add volume to the buttocks.",
      "Achieve a fuller, lifted, and contoured appearance.",
    ],
  },
  {
    id: 11,
    title: "Bikini Fillers (Intimate Rejuvenation)",
    img: Bikini ,
    points: [
      "Restore volume and firmness in the intimate area.",
      "Improve skin texture and enhance overall comfort.",
    ],
  },
];

const FillersTypeSection = () => {
  return (
    <section className="fillers-section">
      <h2 className="fillers-title">Types of Filler Treatments We Offer at Rama Care Polyclinic</h2>
      <p className="fillers-intro">
        At Rama Care Polyclinic in Dubai, we provide advanced filler treatments designed to enhance your natural beauty,
        restore lost volume, and achieve a youthful, refreshed look. Our expert doctors use only FDA-approved dermal
        fillers to ensure safety, precision, and long-lasting results.
      </p>

      <div className="fillers-container">
        {fillers.map((filler) => (
          <div key={filler.id} className="filler-card">
            <img src={filler.img} alt={filler.title} className="filler-img" />
            <div className="filler-content">
              <h3>{filler.title}</h3>
              <ul>
                {filler.points.map((point, index) => (
                  <li key={index}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FillersTypeSection;
