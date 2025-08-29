import AvatartAndBackground from "../../../../../components/AvatartAndBackground";
import ProfileWebsite from "./Website";
import FormButton from "../../Form/FormButton";
import useIsNext from "@/pages/Create/hook/useIsNext";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem, setisCreateding, resetAll} from "@/store/module/create";
import Input from "@/components/library/Input";
import FormItem from "@/components/Form/FormItem";
import {useTranslation} from "react-i18next";
import {DatePicker, ConfigProvider, Select, InputNumber} from "antd";
import useSignMessageHandler from "@/Hook/common/useSignMessageHandler";
import {createProject} from "@/api";
import {useAccount, useNetwork, useSwitchNetwork} from "wagmi";
import {useConnectModal} from "@rainbow-me/rainbowkit";
import {chainInfo} from "@/utils/constants/global";
import userTokenList from "@/Hook/common/useTokenList";
import {useNavigate} from "react-router-dom";
import {Message} from "@/utils/toast";
import {useState} from "react";
const {RangePicker} = DatePicker;
const Profile = () => {
  const {chain} = useNetwork();
  const {isConnected} = useAccount();
  const {openConnectModal} = useConnectModal();
  const {switchNetwork} = useSwitchNetwork();
  const navigate = useNavigate();
  const envChainId = chainInfo.chainId;
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const {profileIsNext} = useIsNext();
  const profile = useAppSelector((state) => state.create.profile);
  const projectLogo = useAppSelector((state) => state.create.profile.projectLogo);
  const evidence = useAppSelector((state) => state.create.profile.evidence);
  const {signData, isSignatureCached} = useSignMessageHandler();
  const {tokenList} = userTokenList();
  const isCreading = useAppSelector((state) => state.create.isCreading);

  const [projectSymbolError, setProjectSymbolError] = useState<{error: boolean; errorMsg: string}>({
    error: false,
    errorMsg: "common.inputPureLettersErr",
  });
  const changeProjectSymbol = (e: React.FocusEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setProjectSymbolError({...projectSymbolError, error: !/^[A-Za-z]*$/.test(value)});
    dispatch(setProfileItem({projectSymbol: value}));
  };
  const uploadEvidenceSuccess = (url: string) => {
    dispatch(setProfileItem({evidence: url}));
  };
  const uploaAvatardSuccess = (url: string) => {
    dispatch(setProfileItem({projectLogo: url}));
  };

  const changeName = (
    e: React.ChangeEvent<HTMLInputElement> | number | null,
    paramName: string,
  ) => {
    let value: string | number | null = e ? (typeof e === "number" ? e : e.target.value) : null;
    // if(['releaseCount','releaseAmount','releaseMinAmount', 'releaseMaxAmount'].includes(paramName)){
    //   value = parseInt(value)
    // }
    dispatch(setProfileItem({[paramName]: value}));
  };

  const changeReleaseTime = (value: any) => {
    dispatch(setProfileItem({releaseStartTime: value ? value[0]?.unix().toString() : null}));
    dispatch(setProfileItem({releaseEndTime: value ? value[1]?.unix().toString() : null}));
  };

  const changeProjectTime = (value: any) => {
    dispatch(setProfileItem({projectStartTime: value ? value[0]?.unix().toString() : null}));
    dispatch(setProfileItem({projectEndTime: value ? value[1]?.unix().toString() : null}));
  };

  const changeReleaseToken = (value: string) => {
    dispatch(setProfileItem({releaseToken: value}));
  };

  const create = async () => {
    if (!isConnected) {
      openConnectModal && openConnectModal();
      return;
    }
    if (chain?.id !== envChainId) {
      return switchNetwork && switchNetwork(envChainId);
    }
    if (!isSignatureCached()) {
      return signData();
    }
    dispatch(setisCreateding(true));
    createProject({...profile})
      .then(() => {
        dispatch(resetAll());
        navigate("/explore");
        Message.success(t("create.success"));
      })
      .finally(() => {
        dispatch(setisCreateding(false));
      });
  };

  return (
    <div className="w-full">
      <ConfigProvider
        theme={{
          token: {
            // Seed Token，影响范围大
            colorPrimary: "#6D73D7",
            borderRadius: 6,
          },
          components: {
            DatePicker: {},
          },
        }}
      >
        <FormItem label="create.profile.name">
          <Input onChange={(e) => changeName(e, "projectChineseName")} />
        </FormItem>
        <FormItem label="create.profile.nameEn">
          <Input onChange={(e) => changeName(e, "projectEnglishName")} />
        </FormItem>
        <FormItem
          label="create.profile.shortName"
          error={projectSymbolError.error}
          errorMsg={projectSymbolError.errorMsg}
        >
          <Input
            error={projectSymbolError.error}
            placeholder={t("create.profile.shortNamePlaceholder")}
            onChange={changeProjectSymbol}
          />
        </FormItem>
        <FormItem label="Logo">
          <AvatartAndBackground avatar={projectLogo ?? ""} onAvatarSuccess={uploaAvatardSuccess} />
        </FormItem>
        <FormItem label="create.profile.publishNum">
          <InputNumber
            className="w-full py-[11px]"
            min={1}
            onChange={(e) => changeName(e, "releaseCount")}
          />
        </FormItem>
        <FormItem label="create.profile.token">
          <Select
            className="w-full h-[54px]"
            onChange={changeReleaseToken}
            options={tokenList.map((d) => ({
              value: d.address,
              label: d.symbol,
            }))}
          />
        </FormItem>
        <FormItem label="create.profile.collectNum">
          <InputNumber
            className="w-full py-[11px]"
            min={1}
            onChange={(e) => changeName(e, "releaseAmount")}
          />
        </FormItem>
        <FormItem label="create.profile.buyAmount">
          <div className="flex items-center">
            <InputNumber
              className="w-full py-[11px]"
              min={0}
              onChange={(e) => changeName(e, "releaseMinAmount")}
            />
            <div className="h-[1px] w-4 bg-[#D9D9D9] mx-3"></div>
            <InputNumber
              className="w-full py-[11px]"
              min={0}
              onChange={(e) => changeName(e, "releaseMaxAmount")}
            />
          </div>
        </FormItem>
        <FormItem label="create.profile.expectedRevenueCn">
          <Input onChange={(e) => changeName(e, "expectedRevenueCn")} />
          {/* <div className="flex items-center">
          <InputNumber 
              className="w-full py-[11px]"
              min={0}
              max={99.99}
              onChange={(e) => changeName(e, 'expectedRevenueMin')}
          />
          <div className="h-[1px] w-4 bg-[#D9D9D9] mx-3"></div>
          <InputNumber 
              className="w-full py-[11px]"
              min={0}
              max={100}
              onChange={(e) => changeName(e, 'expectedRevenueMax')}
          />
        </div> */}
        </FormItem>
        <FormItem label="create.profile.expectedRevenueEn">
          <Input onChange={(e) => changeName(e, "expectedRevenueEn")} />
        </FormItem>
        <FormItem label="create.profile.collectTime">
          <RangePicker
            className="h-[52px] max-w-80"
            showTime={{format: "HH"}}
            format="YYYY-MM-DD HH:mm"
            onChange={changeReleaseTime}
          />
        </FormItem>

        <FormItem label="create.profile.projectCycle">
          <RangePicker
            className="h-[52px] max-w-80"
            showTime={{format: "HH"}}
            format="YYYY-MM-DD HH:mm"
            onChange={changeProjectTime}
          />
        </FormItem>
        <ProfileWebsite />
        <FormItem label="create.profile.projectDes">
          <Input onChange={(e) => changeName(e, "descriptionCn")} />
        </FormItem>
        <FormItem label="create.profile.projectDesEn">
          <Input onChange={(e) => changeName(e, "descriptionEn")} />
        </FormItem>
        <FormItem label="create.profile.prove">
          <AvatartAndBackground avatar={evidence ?? ""} onAvatarSuccess={uploadEvidenceSuccess} />
        </FormItem>
      </ConfigProvider>
      <div className="flex flex-col items-center py-10 lg:pt-[190px] pb-[55px]">
        <FormButton
          classNmae="mb-6 w-full max-w-[320px]"
          loading={isCreading}
          nextText="create.createButton"
          handleNext={create}
          isNext={!projectSymbolError.error && profileIsNext}
          disabled={projectSymbolError.error || !profileIsNext}
        />
        <div className="text-[#303132] text-sm">{t("create.profile.tips")}</div>
      </div>
    </div>
  );
};
export default Profile;
