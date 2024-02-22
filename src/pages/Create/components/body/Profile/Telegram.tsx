import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileTelegram = () => {
  const dispatch = useAppDispatch();
  const telegram = useAppSelector((state) => state.create.profile.telegram);
  const changeGithub = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    dispatch(setProfileItem({telegram: e.target.value}));
  };
  return (
    <FormItem label="create.profile.telegram">
      <Input
        placeholder="eg. https://t.me/pegoofficial"
        defaultValue={telegram}
        onBlurCapture={changeGithub}
      />
    </FormItem>
  );
};

export default ProfileTelegram;
