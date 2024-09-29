import React from "react";
import FormItem from "@/components/Form/FormItem";
import TextArea from "@/components/library/TextArea";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";
import {useTranslation} from "react-i18next";

const ProfileAbout = () => {
  const {t} = useTranslation();
  const dispatch = useAppDispatch();
  const about = useAppSelector((state) => state.create.profile.about);
  const changeAbout = (e: React.FocusEvent<HTMLTextAreaElement>) => {
    //console.log(e.target.value);
    dispatch(setProfileItem({about: e.target.value}));
  };
  return (
    <FormItem label="create.profile.about">
      <TextArea
        placeholder={t("create.profile.daoAbout")}
        defaultValue={about}
        onBlurCapture={changeAbout}
      />
    </FormItem>
  );
};

export default ProfileAbout;
