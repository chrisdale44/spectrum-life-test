import { useFormContext } from "react-hook-form";

const TextInput = ({ name, label }) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div
      className={`relative border-2 rounded-lg focus-within:border-[#604BFF] my-4 ${
        errors[name]?.message ? "border-[#e11c1c]" : "border-gray-300"
      }`}
    >
      <label className="block px-4 pt-4 text-sm font-bold text-gray-500">
        {label}
      </label>
      <input
        className="w-full px-4 py-2 text-lg bg-transparent outline-none"
        type="text"
        {...register(name)}
        data-testid={`${name}-input`}
      />
      {errors[name]?.message ? (
        <p className="text-[#e11c1c] text-md px-4 py-2">
          {errors[name].message}
        </p>
      ) : null}
    </div>
  );
};

export default TextInput;
