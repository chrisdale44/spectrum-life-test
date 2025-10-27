import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingFormSchema } from "./schema";
import UserInfo from "./steps/UserInfo";
import FormatSelection from "./steps/FormatSelection";
import SubmitConfirmation from "./steps/SubmitConfirmation";
import { useState } from "react";

const BookingForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(bookingFormSchema),
    mode: "onTouched",
  });

  const handleSubmitForm = () => {
    setFormSubmitted(true);
  };

  return formSubmitted ? (
    <form onSubmit={handleSubmit(handleSubmitForm)}>
      <FormStepper
        errors={errors}
        steps={[
          <UserInfo register={register} errors={errors} />,
          <FormatSelection register={register} errors={errors} />,
        ]}
      />
    </form>
  ) : (
    <SubmitConfirmation />
  );
};

export default BookingForm;
