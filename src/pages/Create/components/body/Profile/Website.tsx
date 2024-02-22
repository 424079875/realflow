import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileWebsite = () => {
  const dispatch = useAppDispatch();
  const website = useAppSelector((state) => state.create.profile.website);
  const changeWebsite = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    dispatch(setProfileItem({website: e.target.value}));
  };
  return (
    <FormItem label="create.profile.website">
      <Input
        placeholder="eg. https://pego.network/"
        defaultValue={website}
        onBlurCapture={changeWebsite}
      />
    </FormItem>
  );
};

export default ProfileWebsite;
