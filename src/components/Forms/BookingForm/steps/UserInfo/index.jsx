import TextInput from "@/components/FormComponents/TextInput";

const UserInfo = () => {
  return (
    <div>
      <TextInput name="gpName" label="GP Name" />
      <TextInput name="email" label="Email" />
      <TextInput name="telephone" label="Contact Number" />
    </div>
  );
};

export default UserInfo;
