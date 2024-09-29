import CopyButton from "@/components/Button/CopyButton";
import SendButton from "@/components/Button/SendButton";
import TokenTab from "./TokenTab";
import useDaoBaseInfo from "../hook/useDaoBaseInfo";
import Loading from "@/components/library/Loading";
import StepBox from "@/pages/Create/components/body/StepBox";
import {useTranslation} from "react-i18next";
import {useMediaQuery} from "usehooks-ts";
import formateAddress from "@/utils/formate/formateAddress";

const Treasury = () => {
  const {loading, overview} = useDaoBaseInfo();
  const {t} = useTranslation();
  const isPc = useMediaQuery("(min-width: 768px)");

  if (loading) {
    return (
      <div className="w-full p-6">
        <Loading />
      </div>
    );
  }
  return (
    <div className="flex-1">
      <StepBox title="dao.aside.treasury">
        {/* <div className="flex items-center justify-end p-6 gap-2">
          <CopyButton text={overview?.timelock?.id} />
          <SendButton />
        </div> */}
        <div className="mt-6 mb-5 p-5 bg-nav-bg rounded-xl flex items-center justify-between">
          <div>
            <div className="font-semibold">{t("dao.treasuryAddress")}</div>
            <div className="flex items-center ">
              {isPc ? overview?.timelock?.id : formateAddress(overview?.timelock?.id)}{" "}
              <CopyButton
                text={overview?.timelock?.id}
                className="border-none !w-8 !h-8 !bg-transparent hover:!text-primary-color"
              />
            </div>
          </div>
          <div>
            <SendButton />
          </div>
          {/* <ListItem
            className="bg-nav-bg pb-4"
            avatar={getAddressAvatar(overview?.timelock?.id)}
            label={formateAddress(overview?.timelock?.id)}
            desc={formateAddress(overview?.timelock?.id)}
            value={overview?.timelock?.id}
          >
          </ListItem> */}
        </div>
        <TokenTab timelockAddress={overview?.timelock?.id} />
      </StepBox>
    </div>
  );
};

export default Treasury;
