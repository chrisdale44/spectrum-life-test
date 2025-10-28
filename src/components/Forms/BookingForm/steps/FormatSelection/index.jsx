import RadioButtonGroup from "@/components/FormComponents/RadioButtonGroup";

const FormatSelection = () => {
  return (
    <div>
      <h2 className="font-bold text-xl my-8">
        Select your preffered appointment format
      </h2>
      <RadioButtonGroup
        name="format"
        options={[
          { value: "video", label: "Video" },
          { value: "audio", label: "Audio" },
        ]}
      />
    </div>
  );
};

export default FormatSelection;
