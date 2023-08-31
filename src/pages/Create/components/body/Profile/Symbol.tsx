import React from "react";
import FormItem from "../../Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileSymbol = () => {
  const dispatch = useAppDispatch();
  const symbol = useAppSelector((state) => state.create.profile.symbol);
  const changeSymbol = (e: React.FocusEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    dispatch(setProfileItem({symbol: e.target.value}));
  };
  return (
    <FormItem label="create.profile.symbol" isRequire>
      <Input placeholder="eg. SP" defaultValue={symbol} onBlurCapture={changeSymbol} />
    </FormItem>
  );
};

export default ProfileSymbol;
