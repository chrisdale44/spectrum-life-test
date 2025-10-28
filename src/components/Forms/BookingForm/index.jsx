import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingFormSchema, initialBookingFormData } from "./schema";
import UserInfo from "./steps/UserInfo";
import FormatSelection from "./steps/FormatSelection";
import SubmitConfirmation from "./steps/SubmitConfirmation";
import FormStepper from "@/components/FormComponents/FormStepper";
import { useAtom } from "jotai";
import { persistentFormDataAtom } from "@/store/persistentAtoms";

const BookingForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useAtom(persistentFormDataAtom);

  const { handleSubmit, watch, reset } = useForm({
    resolver: zodResolver(bookingFormSchema),
    mode: "onTouched",
  });

  const watchedFields = watch();

  useEffect(() => {
    setFormData(watchedFields);
  }, [watchedFields, setFormData]);

  useEffect(() => {
    reset(formData);
  }, []);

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
      <FormStepper steps={[<UserInfo />, <FormatSelection />]} />
    </form>
  ) : (
    <SubmitConfirmation />
  );
};

export default BookingForm;
