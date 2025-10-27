import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingFormSchema, initialBookingFormData } from "./schema";
import UserInfo from "./steps/UserInfo";
import FormatSelection from "./steps/FormatSelection";
import SubmitConfirmation from "./steps/SubmitConfirmation";
import { useAtom } from "jotai";
import { persistentFormDataAtom } from "/store/persistentFormDataAtom";

const BookingForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useAtom(persistentFormDataAtom);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(bookingFormSchema),
    mode: "onTouched",
  });

  const watchedFields = watch();

  useEffect(() => {
    reset(formData);
  }, []);

  useEffect(() => {
    setFormData(watchedFields);
  }, [watchedFields, setFormData]);

  const onSubmit = (data) => {
    console.log("Form submitted: ", data);
    setFormSubmitted(true);
    clearForm();
  };

  const clearForm = () => {
    setFormData(initialBookingFormData);
    reset(initialBookingFormData);
  };

  return formSubmitted ? (
    <form onSubmit={handleSubmit(onSubmit)}>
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
