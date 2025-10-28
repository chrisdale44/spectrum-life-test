import TextInput from "@/components/FormComponents/TextInput";

const UserInfo = () => {
  return (
    <div>
      <h2 className="font-bold text-xl my-8">
        Please confirm or add to the below GP Contact Details.
      </h2>
      <TextInput name="gpName" label="GP Name" />
      <TextInput name="email" label="Email" />
      <TextInput name="telephone" label="Contact Number" />
    </div>
  );
};

export default UserInfo;
