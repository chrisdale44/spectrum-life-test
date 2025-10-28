import RadioGroup from "@/components/FormComponents/RadioGroup";

const FormatSelection = () => {
  return (
    <div>
      <RadioGroup name="format" options={["video", "audio"]} />
    </div>
  );
};

export default FormatSelection;
