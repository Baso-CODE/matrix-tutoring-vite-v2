import { useRef, useState } from "react";
import { faqDummy } from "../../helper/DummyData/faqDummy";
import "./AccordionFAQ.css";

const Accordion = ({ title, content, isOpen, onClick }) => {
  const contentRef = useRef(null);

  return (
    <div className="accordion-container-faq">
      <button
        className={`accordion-button-faq ${isOpen ? "rotate" : ""}`}
        onClick={onClick}>
        <span>{title}</span>
        <svg
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"></path>
        </svg>
      </button>
      <div
        ref={contentRef}
        className="accordion-content"
        style={{
          maxHeight:
            isOpen && contentRef.current
              ? `${contentRef.current.scrollHeight}px`
              : "0px",
        }}>
        <div className="accordion-content-inner">{content}</div>
      </div>
    </div>
  );
};

const AccordionFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(
    faqDummy.length > 0 ? 0 : null,
  );

  const handleAccordionClick = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="main-container-faq">
      <div className="main-wrapper-faq">
        <div className="accordion-title-faq">Frequently Asked Question</div>

        <div className="accordion-wrapper-faq">
          {faqDummy.length > 0 ? (
            faqDummy.map((item, index) => (
              <Accordion
                key={item.id}
                id={item.id}
                title={item.pertanyaan}
                content={item.jawaban}
                isOpen={index === activeIndex}
                onClick={() => handleAccordionClick(index)}
              />
            ))
          ) : (
            <p className="text-center text-gray-600">
              Tidak ada FAQ yang tersedia saat ini.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccordionFAQ;
