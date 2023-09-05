import FormItem from "@/components/Form/FormItem";
import EditBox from "./EditBox";
import Header from "./Header";
import Input from "@/components/library/Input";

const CreateProposals = () => {
  return (
    <div>
      <Header />
      <div className="pt-[100px] px-4 max-w-xl mx-auto md:mx-auto s-box">
        <FormItem label={"proposals.create.title"}>
          <Input />
        </FormItem>
        <EditBox />
        <FormItem className="pt-6" label={"proposals.create.discustion"}>
          <Input placeholder="eg. https://discord.com" />
        </FormItem>
      </div>
    </div>
  );
};

export default CreateProposals;
