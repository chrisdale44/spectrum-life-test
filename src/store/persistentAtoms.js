import { atomWithStorage } from "jotai/utils";
import { initialBookingFormData } from "../components/Forms/BookingForm/schema";

export const persistentFormDataAtom = atomWithStorage(
  "app-form-data",
  initialBookingFormData,
  undefined,
  {
    getOnInit: true,
  }
);
