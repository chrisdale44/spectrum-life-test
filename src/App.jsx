import "./App.css";
import BookingForm from "@/components/forms/BookingForm";
import Footer from "@/components/ui/Footer";

function App() {
  return (
    <>
      <div className="flex justify-center items-center">
        <BookingForm />
      </div>
      <Footer />
    </>
  );
}

export default App;
