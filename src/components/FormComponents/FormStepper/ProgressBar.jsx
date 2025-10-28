const ProgressBar = ({ currentStep, stepsLength }) => {
  return (
    <div className="bg-[#ccc] h-1.5 w-full rounded-sm relative overflow-hidden">
      <div
        className="bg-[#604BFF] h-full "
        style={{
          width: `${((currentStep + 1) / (stepsLength + 1)) * 100}%`,
        }}
      ></div>
    </div>
  );
};

export default ProgressBar;
