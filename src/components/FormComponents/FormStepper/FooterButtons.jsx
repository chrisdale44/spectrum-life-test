const FooterButtons = ({ isLastStep, handleNext, handlePrev, hasErrors }) => {
  return (
    <div>
      <button type="button" onClick={handlePrev}>
        Previous
      </button>
      <button
        type={isLastStep ? "submit" : "button"}
        onClick={() => (!isLastStep ? handleNext() : null)}
        disabled={hasErrors}
      >
        Continue
      </button>
    </div>
  );
};

export default FooterButtons;
