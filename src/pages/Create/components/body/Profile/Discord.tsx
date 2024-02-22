import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileDiscord = () => {
  const dispatch = useAppDispatch();
  const discord = useAppSelector((state) => state.create.profile.discord);
  const changeDiscord = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    dispatch(setProfileItem({discord: e.target.value}));
  };
  return (
    <FormItem label="create.profile.discord">
      <Input
        placeholder="eg. https://discord.com/invite/kzXKebRpfD"
        defaultValue={discord}
        onBlurCapture={changeDiscord}
      />
    </FormItem>
  );
};

export default ProfileDiscord;
