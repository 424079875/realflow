import React from "react";
import FormItem from "@/components/Form/FormItem";
import Input from "@/components/library/Input";
import {useAppDispatch, useAppSelector} from "@/store/hook";
import {setProfileItem} from "@/store/module/create";

const ProfileName = () => {
  const dispatch = useAppDispatch();
  const name = useAppSelector((state) => state.create.profile.name);
  const changeName = (e: React.FocusEvent<HTMLInputElement>) => {
    //console.log(e.target.value);
    dispatch(setProfileItem({name: e.target.value}));
  };
  return (
    <FormItem label="create.profile.name" isRequire>
      <Input placeholder="DAO name" defaultValue={name} onBlurCapture={changeName} />
    </FormItem>
  );
};

export default ProfileName;
