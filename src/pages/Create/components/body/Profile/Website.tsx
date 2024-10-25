import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";

const ProfileWebsite = () => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const [error, setError] = React.useState(false);
  const website = useAppSelector((state) => state.create.profile.website);
  const changeWebsite = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    setError(e.target.value.length > 0 && !e.target.value.startsWith("http"));
    dispatch(setProfileItem({website: e.target.value}));
  };
  return (
    <FormItem
      label="create.profile.website"
      error={error}
      errorMsg={t("create.profile.websiteErr1", {website: "http"})}
    >
      <Input
        placeholder="https://xxx"
        error={error}
        defaultValue={website}
        onChange={changeWebsite}
      />
    </FormItem>
  );
};

export default ProfileWebsite;
