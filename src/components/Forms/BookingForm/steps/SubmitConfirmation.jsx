import CheckMark from "@/components/icons/CheckMark";
import Button from "@/components/ui/Button";

const SubmitConfirmation = () => {
  const handleReturn = () => {
    window.location.reload();
  };

  return (
    <div className="text-center" data-testid="submit-confirmation-step">
      <div className="bg-[#05B67C] rounded-[50%] text-white h-[120px] w-[120px] flex justify-center items-center my-0 mx-auto">
        <CheckMark className="size-16" />
      </div>
      <h2 className="font-bold text-xl my-6">Booking Confirmed!</h2>
      <section className="">
        <p className="mb-4 md:text-md">
          You should soon receive an email confirming your booking, followed by
          a reminder email the day before your appointment to your registered
          email address.
        </p>
        <p className="mb-4">
          To attend or cancel your session go to the booking area by clicking
          the calendar icon in the top navigation
        </p>
      </section>
      <aside className="bg-[#FFEF99] rounded-xl p-4 mb-8 text-left">
        <h3 className="font-bold">Important Node</h3>
        <p className="my-4">
          For both audio appointments and video appointments, you will need to
          return to the portal to join your session at the scheduled time
        </p>
        <p className="my-4">
          Clinicians do not call users directly. Ensure you log in a few minutes
          before your appointment to avoid missing your session.
        </p>
      </aside>
      <Button
        className="w-full my-4"
        value="Return to Home"
        onClick={handleReturn}
      />
    </div>
  );
};

export default SubmitConfirmation;
