import { useFormContext } from "react-hook-form";

const TextInput = ({ name, label }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div>
      <label>{label}</label>
      <input type="text" {...register(name)} />
      {errors[name] ? <p>{errors}</p> : null}
    </div>
  );
};

export default TextInput;
