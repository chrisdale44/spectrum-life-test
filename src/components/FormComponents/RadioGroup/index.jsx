import { useFormContext } from "react-hook-form";

const RadioGroup = ({ name, options }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      {options.map((option, i) => (
        <input
          key={`${option}-${i}`}
          type="radio"
          value={option}
          {...register(option)}
        />
      ))}
      {errors[name] ? <p>{errors}</p> : null}
    </div>
  );
};

export default RadioGroup;
