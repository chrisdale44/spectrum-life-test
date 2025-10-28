import { useState } from "react";
import ProgressBar from "./ProgressBar";
import Navigation from "./NavigationButtons";
import { useFormContext } from "react-hook-form";

const FormStepper = ({ steps }) => {
  const { trigger } = useFormContext();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = async (e) => {
    e.preventDefault();
    const isValid = await trigger(steps[currentStep].fields);
    if (!isValid) return;
    setCurrentStep((prev) => (prev += 1));
  };

  const handlePrev = () => {
    if (currentStep === 0) return;
    setCurrentStep((prev) => (prev -= 1));
  };

  return (
    <div className="overflow-hidden">
      <ProgressBar currentStep={currentStep} stepsLength={steps.length} />
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentStep * 100}%)` }}
      >
        {steps.map((step, index) => (
          <div key={index} className="shrink-0 w-full h-full">
            {step.content}
          </div>
        ))}
      </div>
      <Navigation
        currentStep={currentStep}
        stepsLength={steps.length}
        handleNext={handleNext}
        handlePrev={handlePrev}
      />
    </div>
  );
};

export default FormStepper;
