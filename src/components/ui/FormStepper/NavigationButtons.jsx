import Button from "@/components/ui/Button";

const NavigationButtons = ({
  currentStep,
  stepsLength,
  handleNext,
  handlePrev,
}) => {
  const isLastStep = currentStep === stepsLength - 1;

  return (
    <div className="mt-8 flex w-full justify-center md:justify-end gap-4">
      <Button
        secondary={true}
        type="button"
        onClick={handlePrev}
        value="Previous"
        disabled={currentStep === 0}
        className="grow md:grow-0"
        data-testid="previous-button"
      />
      <Button
        type={isLastStep ? "submit" : "button"}
        onClick={(e) => (!isLastStep ? handleNext(e) : console.log("submit"))}
        value="Continue"
        className="grow md:grow-0"
        data-testid="next-button"
      />
    </div>
  );
};

export default NavigationButtons;
