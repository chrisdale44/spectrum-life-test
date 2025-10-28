const Button = ({ secondary, className, ...props }) => (
  <input
    type="button"
    className={`py-3 px-8 rounded-xl ${
      secondary
        ? "bg-white border-[#604BFF] border-2  text-[#604BFF]"
        : "bg-[#604BFF] text-white"
    } ${className}`}
    {...props}
  />
);

export default Button;
