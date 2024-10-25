import Button from "@/components/library/Button";
import {useAppDispatch} from "@/store/hook";
import {setTranstionList} from "@/store/module/proposals";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {useTranslation} from "react-i18next";
import {IoIosAdd} from "react-icons/io";
import {useNavigate, useParams} from "react-router-dom";
import {useAccount} from "wagmi";

const CreateButton = () => {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useAppDispatch();
  const {t} = useTranslation();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const openCreateProposals = () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    dispatch(setTranstionList([]));
    navigate(`/${params.id}/create`);
  };
  return (
    <Button
      className="create_proposals h-[52px] border-primary-color rounded-xl !text-primary-color md:hover:!text-white"
      onClick={openCreateProposals}
    >
      <span className="flex items-center justify-center ">
        <IoIosAdd size={20} />

        <span className=" max-md:hidden">{t("dao.newProposals")}</span>
      </span>
    </Button>
  );
};

export default CreateButton;
