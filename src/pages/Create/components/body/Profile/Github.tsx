import React from "react";
import FormItem from "../../Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileGithub = () => {
  const dispatch = useAppDispatch();
  const github = useAppSelector((state) => state.create.profile.github);
  const changeGithub = (e: React.FocusEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    dispatch(setProfileItem({github: e.target.value}));
  };
  return (
    <FormItem label="create.profile.github">
      <Input placeholder="eg. https://" defaultValue={github} onBlurCapture={changeGithub} />
    </FormItem>
  );
};

export default ProfileGithub;
