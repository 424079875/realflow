import DaoCard from "@/components/DaoCard";
import {useAppDispatch} from "@/store/hook";
import {addFavorite, removeFavorite} from "@/store/module/favorite";
import {IDaoCard} from "@/type/store/daoCard";
import {useState} from "react";

const Explore = () => {
  const dispatch = useAppDispatch();
  const [daoList, setDaoList] = useState<IDaoCard[]>([
    {
      id: 1,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "XieDao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 10,
      votes: 5,
    },
    {
      id: 2,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "YaSol Dao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 4,
      votes: 2,
    },
    {
      id: 3,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "YA Dao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 2,
      votes: 6,
    },
    {
      id: 4,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "Niu Dao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 5,
      votes: 5,
    },
    {
      id: 5,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x012b261effbf548f2b9a495d50b81a8a7c1dd941?s=64&cb=6e72a55fac419686",
      daoName: "Ac Dap",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 1,
      votes: 1,
    },
    {
      id: 6,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "Cai Dao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 0,
      votes: 0,
    },
    {
      id: 7,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "Qia Dao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 10,
      votes: 5,
    },
    {
      id: 8,
      avatar:
        "https://cdn.stamp.fyi/space-sx/0x9ac2f6c9b0a411b336edb487bb5e8588da36b180?s=180&cb=ab1028f27a698bfc",
      daoName: "NIUNIU Dao",
      daoAbout: "This is test Dao about,please ignore it",
      isFavorite: false,
      proposals: 10,
      votes: 5,
    },
  ]);
  const onFavorite = (id: number) => {
    const list = [...daoList];
    const item = list.find((item) => item.id === id);
    if (item) {
      item.isFavorite = !item.isFavorite;
      if (item.isFavorite) {
        dispatch(addFavorite({id: item.id, avatar: item.avatar}));
      } else {
        dispatch(removeFavorite({id: item.id, avatar: item.avatar}));
      }
    }
    setDaoList(list);
  };
  return (
    <div className="px-4 mx-auto max-w-screen-md pt-5">
      <h2 className="mt-3 mb-6 mono text-text-color !text-[28px]">Explore</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-3">
        {daoList.map((item) => (
          <DaoCard key={item.id} {...item} onFavorite={onFavorite} />
        ))}
      </div>
    </div>
  );
};

export default Explore;
