import { useState, useEffect } from "react";
import { useForm, useWatch, FormProvider } from "react-hook-form";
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

  const methods = useForm({
    resolver: zodResolver(bookingFormSchema),
    mode: "onTouched",
  });
  const { handleSubmit, control, reset } = methods;

  const watchedFields = useWatch({ control });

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
    <SubmitConfirmation />
  ) : (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormStepper steps={[<UserInfo />, <FormatSelection />]} />
      </form>
    </FormProvider>
  );
};

export default BookingForm;
