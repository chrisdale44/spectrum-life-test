import { useState, useEffect } from "react";
import { useForm, useWatch, FormProvider } from "react-hook-form";
import { useAtom } from "jotai";
import { zodResolver } from "@hookform/resolvers/zod";
import { persistentFormDataAtom } from "@/store/persistentAtoms";
import { bookingFormSchema, initialBookingFormData } from "./schema";
import UserInfo from "./steps/UserInfo";
import FormatSelection from "./steps/FormatSelection";
import SubmitConfirmation from "./steps/SubmitConfirmation";
import FormStepper from "@/components/ui/FormStepper";

const BookingForm = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useAtom(persistentFormDataAtom);

  const methods = useForm({
    resolver: zodResolver(bookingFormSchema),
    mode: "onChange",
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

  return (
    <div className="max-w-120 mx-6 my-6" data-testid="booking-form">
      {formSubmitted ? (
        <SubmitConfirmation />
      ) : (
        <FormProvider {...methods}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FormStepper
              steps={[
                {
                  content: <UserInfo />,
                  fields: ["gpName", "email", "telephone"],
                },
                {
                  content: <FormatSelection />,
                  fields: ["format"],
                },
              ]}
            />
          </form>
        </FormProvider>
      )}
    </div>
  );
};

export default BookingForm;
