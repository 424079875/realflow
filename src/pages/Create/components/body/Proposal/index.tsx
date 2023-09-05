import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProposal} from "@/store/module/create";
import {useTranslation} from "react-i18next";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";

const Proposal = () => {
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const {proposalIsNext} = useIsNext();
  const proposal = useAppSelector((state) => state.create.proposal);
  const changeProposal = (e: React.FocusEvent<HTMLInputElement>) => {
    dispatch(setProposal(parseInt(e.target.value)));
  };
  return (
    <div>
      <FormItem label={t("create.proposal.threshold")}>
        <Input
          defaultValue={proposal === 0 ? "" : proposal.toString()}
          placeholder="1"
          onBlurCapture={changeProposal}
        />
      </FormItem>
      <FormButton isNext={proposalIsNext} />
    </div>
  );
};

export default Proposal;
