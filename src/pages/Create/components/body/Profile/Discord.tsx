import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";

const ProfileDiscord = () => {
  const dispatch = useAppDispatch();
  const discord = useAppSelector((state) => state.create.profile.discord);
  const [error, setError] = React.useState(false);
  const {t} = useTranslation();
  const changeDiscord = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    setError(e.target.value.length > 0 && !e.target.value.startsWith("https://discord.com/"));

    dispatch(setProfileItem({discord: e.target.value}));
  };
  return (
    <FormItem
      label="create.profile.discord"
      error={error}
      errorMsg={t("create.profile.websiteErr1", {website: "https://discord.com/"})}
    >
      <Input
        placeholder="https://discord.com/xxx"
        defaultValue={discord}
        error={error}
        onChange={changeDiscord}
      />
    </FormItem>
  );
};

export default ProfileDiscord;
