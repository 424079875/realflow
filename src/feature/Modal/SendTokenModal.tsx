import AddressInput from "@/components/Input/AddressInput";
import Modal, {IModalRef} from "@/components/library/Modal";
import {
  PropsWithChildren,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from "react";
import {useTranslation} from "react-i18next";
import TokenSelect from "../TokenSelect";
import getTokenList from "@/web3/methods/getTokenList";
import {IListItem} from "./ListItem";
import useDefaultToken from "@/Hook/common/useDefaultToken";
import {OtherTokenIcon} from "@/utils/constants/assets";
import {formatEther} from "viem";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import checkAddress from "@/utils/checkAddress";
import checkNumber from "@/utils/checkNumber";
import Button from "@/components/library/Button";
import {Message} from "@/utils/toast";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setSendTokeItem, setTranstionList} from "@/store/module/proposals";
import {ITranstionItem} from "@/type/store/proposals/proposalsCreat";
import classNames from "classnames";
export interface ISendToken {
  recipient: string;
  amout: string;
  defaultToken: string;
  symboal: string;
  id: string;
}
export interface ISendTokenModalRef {
  open: () => void;
  close: () => void;
}
interface ISendTokenModal {
  timeLockAddress: string;
  confirmSendToken?: (item: ISendToken) => void;
}
const SendTokenModal = forwardRef<ISendTokenModalRef, PropsWithChildren<ISendTokenModal>>(
  (props, ref) => {
    const dispatch = useAppDispatch();
    const {timeLockAddress, confirmSendToken} = props;
    const {info} = useDefaultToken(timeLockAddress);
    const {t} = useTranslation();
    const modelRef = useRef<IModalRef>(null);
    const amout = useAppSelector((state) => state.proposals.sendToken.amout);
    const defaultToken = useAppSelector((state) => state.proposals.sendToken.defaultToken);
    const recipient = useAppSelector((state) => state.proposals.sendToken.recipient);
    const defaultId = useAppSelector((state) => state.proposals.sendToken.id);
    const transtionList = useAppSelector((state) => state.proposals.transtionList);

    const [tokenList, setTokenList] = useState<IListItem[]>([info]);
    const [recipientError, setRecipientError] = useState<{error: boolean; errorMsg: string}>({
      error: false,
      errorMsg: "common.notAddress",
    });
    const [amoutError, setAmoutError] = useState<{error: boolean; errorMsg: string}>({
      error: false,
      errorMsg: "common.vaildNumber",
    });
    useEffect(() => {
      const getTokens = async () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const list = (await getTokenList(timeLockAddress)) as unknown as any[];
        //console.log("list", list);
        const tokens = list
          ?.filter((item) => item.type === "ERC-20")
          ?.map((item) => {
            return {
              avatar: OtherTokenIcon,
              label: item.symbol,
              desc: item.name,
              value: item.contractAddress,
              balance: formatEther(item.balance),
            };
          });
        setTokenList([info, ...tokens]);
      };
      if (timeLockAddress) {
        getTokens();
      }
    }, [timeLockAddress, info]);
    const defaultSelectTokenInfo = useMemo(() => {
      return tokenList.find((item) => item.value === defaultToken);
    }, [tokenList, defaultToken]);
    const changeSelectToken = (value: IListItem) => {
      //console.log(value);
      dispatch(setSendTokeItem({defaultToken: value.value}));
    };
    const changeRecipient = (address: string) => {
      const isAddress = checkAddress(address);
      setRecipientError({...recipientError, error: !isAddress});
      isAddress && dispatch(setSendTokeItem({recipient: address}));
    };
    const maxValue = () => {
      dispatch(setSendTokeItem({amout: defaultSelectTokenInfo?.balance as string}));
      setAmoutError({...amoutError, error: false});
    };
    const changeAmout = (e: React.FocusEvent<HTMLInputElement>) => {
      const value = e.target.value;
      const isNumber = checkNumber(value);
      setAmoutError({...amoutError, error: !isNumber});
      isNumber && dispatch(setSendTokeItem({amout: value}));
    };
    const confirmSend = () => {
      if (parseFloat(amout) > 0 && recipient && defaultToken) {
        const id = defaultId
          ? defaultId
          : recipient + defaultSelectTokenInfo?.label + amout + "token";
        const info = {
          recipient,
          amout,
          defaultToken,
          symboal: defaultSelectTokenInfo?.label || "",
          id: id,
        };
        //console.log("info", info);
        const transtionTemp = JSON.parse(JSON.stringify(transtionList)) as ITranstionItem[];
        const selectItemIndex = transtionTemp.findIndex((token) => token.id === id);
        //console.log("selectItemIndex", selectItemIndex);
        if (selectItemIndex !== -1) {
          transtionTemp[selectItemIndex].info = info;
          //console.log("transtionTemp", transtionTemp);
          dispatch(setTranstionList(transtionTemp));
        } else {
          dispatch(setTranstionList([...transtionList, {id: id, type: "token", info: info}]));
        }
        confirmSendToken && confirmSendToken(info);
        modelRef.current?.refsetOpen(false);
        return;
      }
      if (parseFloat(amout) <= 0) {
        return Message.error(t("common.numberMoreThanZero"));
      }
      return Message.error(t("create.reuqire"));
    };
    useImperativeHandle(ref, () => ({
      open: () => modelRef.current?.refsetOpen(true),
      close: () => modelRef.current?.refsetOpen(false),
    }));
    return (
      <Modal ref={modelRef} title={t("proposals.create.sendToken")}>
        <div className="p-6">
          <AddressInput
            error={recipientError.error}
            errorMsg={recipientError.errorMsg}
            defaultValue={recipient}
            label={t("proposals.create.recipient")}
            modalTitle={t("proposals.create.sendToken")}
            onChange={changeRecipient}
          />
          <TokenSelect
            label="proposals.create.token"
            listLabel={"proposals.create.selectToken"}
            list={tokenList}
            defaultSelectAddress={defaultToken}
            onSelect={changeSelectToken}
          />
          <div className=" relative">
            <FormItem
              label="proposals.create.amount"
              isRequire
              error={amoutError.error}
              errorMsg={amoutError.errorMsg}
            >
              <Input
                defaultValue={amout}
                onChange={changeAmout}
                error={amoutError.error}
                unit="Max"
                unitClick={maxValue}
              />
            </FormItem>
          </div>
          <Button
            className={classNames(
              "w-full h-[56px] rounded-xl bg-primary-color border-none text-white mb-5",
              recipientError.error || amoutError.error || !amout || !recipient
                ? "!bg-btn-disabled-color md:hover:!bg-btn-disabled-color"
                : "",
            )}
            disabled={recipientError.error || amoutError.error || !amout || !recipient}
            onClick={confirmSend}
          >
            {t("common.confirm")}
          </Button>
        </div>
      </Modal>
    );
  },
);

export default SendTokenModal;
