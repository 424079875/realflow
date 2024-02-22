import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileTwitter = () => {
  const dispatch = useAppDispatch();
  const twitter = useAppSelector((state) => state.create.profile.twitter);
  const changeTwitter = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    dispatch(setProfileItem({twitter: e.target.value}));
  };
  return (
    <FormItem label="create.profile.twitter">
      <Input
        placeholder="eg. https://twitter.com/pegonetwork"
        defaultValue={twitter}
        onBlurCapture={changeTwitter}
      />
    </FormItem>
  );
};

export default ProfileTwitter;
