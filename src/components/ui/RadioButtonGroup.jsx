import { useFormContext } from "react-hook-form";

const RadioButtonGroup = ({ name, options }) => {
  const {
    register,
    watch,
    formState: { errors },
  } = useFormContext();
  const selectedValue = watch(name);
  const error = errors[name];

  return (
    <div>
      {options.map(({ value, label }, i) => (
        <label
          key={value}
          className={`p-4 rounded-xl cursor-pointer block my-4 border-2 bg-white ${
            selectedValue === value ? "border-[#604BFF]" : "border-gray-300"
          } ${error ? "border-red-500" : ""}`}
          data-testid={`radio-option-${value}`}
        >
          <input
            key={`${value}-${i}`}
            type="radio"
            value={value}
            {...register(name)}
            className="hidden"
          />
          {label}
        </label>
      ))}
      {error ? (
        <p className="text-[#e11c1c] text-md px-4 py-2">{error.message}</p>
      ) : null}
    </div>
  );
};

export default RadioButtonGroup;
