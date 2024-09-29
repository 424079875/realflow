import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";

const ProfileTwitter = () => {
  const dispatch = useAppDispatch();
  const twitter = useAppSelector((state) => state.create.profile.twitter);
  const [error, setError] = React.useState(false);
  const {t} = useTranslation();
  const changeTwitter = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    setError(e.target.value.length > 0 && !e.target.value.startsWith("https://twitter.com/"));

    dispatch(setProfileItem({twitter: e.target.value}));
  };
  return (
    <FormItem
      label="create.profile.twitter"
      error={error}
      errorMsg={t("create.profile.websiteErr1", {website: "https://twitter.com/"})}
    >
      <Input
        placeholder="https://twitter.com/xxx"
        defaultValue={twitter}
        error={error}
        onChange={changeTwitter}
      />
    </FormItem>
  );
};

export default ProfileTwitter;
