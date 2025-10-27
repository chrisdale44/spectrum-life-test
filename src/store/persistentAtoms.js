import { atomWithStorage } from "jotai/utils";
import { initialBookingFormData } from "../components/Forms/BookingForm/schema";

export const persistentFormData = atomWithStorage(
  "app-form-data",
  initialBookingFormData
);
