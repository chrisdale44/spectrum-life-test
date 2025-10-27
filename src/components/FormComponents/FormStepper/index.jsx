import { useState } from "react";
import ProgressBar from "./ProgressBar";
import FooterButtons from "./FooterButtons";
import { useFormContext } from "react-hook-form";

const FormStepper = ({ steps }) => {
  const {
    formState: { errors },
  } = useFormContext();
  const [currentStep, setCurrentStep] = useState(0);
  const hasErrors = Object.keys(errors).length > 0;
  const isLastStep = currentStep === steps.length - 1;

  const handleNext = () => {
    setCurrentStep((prev) => prev++);
  };

  const handlePrev = () => {
    setCurrentStep((prev) => prev--);
  };

  return (
    <div>
      <ProgressBar currentStep={currentStep} stepsLength={steps.length} />
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentStep * 100}%)` }}
      >
        {steps.map((step, index) => (
          <div key={index} className="shrink-0 w-full overflow-hidden">
            {step}
          </div>
        ))}
      </div>
      <FooterButtons
        isLastStep={isLastStep}
        handleNext={handleNext}
        handlePrev={handlePrev}
        hasErrors={hasErrors}
      />
    </div>
  );
};

export default FormStepper;
