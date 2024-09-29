import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";

const ProfileTelegram = () => {
  const dispatch = useAppDispatch();
  const [error, setError] = React.useState(false);
  const telegram = useAppSelector((state) => state.create.profile.telegram);
  const {t} = useTranslation();

  const changeGithub = (e: React.FocusEvent<HTMLInputElement>) => {
    setError(e.target.value.length > 0 && !e.target.value.startsWith("https://t.me/"));
    //console.log(e.target.value);
    dispatch(setProfileItem({telegram: e.target.value}));
  };
  return (
    <FormItem
      label="create.profile.telegram"
      error={error}
      errorMsg={t("create.profile.websiteErr1", {website: "https://t.me/"})}
    >
      <Input
        placeholder="https://t.me/xxx"
        defaultValue={telegram}
        error={error}
        onChange={changeGithub}
      />
    </FormItem>
  );
};

export default ProfileTelegram;
