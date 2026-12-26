
import { Mail, Users, BadgeCheck, Bookmark } from "lucide-react";
import { useContext } from "react";
import { UserDataContext } from "../../context/UserDataContext";

export default function ProfileInfo() {

   const {UserData} = useContext(UserDataContext);
   console.log(UserData);
   


  const statistics = [
    { label: "FOLLOWERS", value: UserData?.followersCount },
    { label: "FOLLOWING", value: UserData?.followingCount },
    { label: "BOOKMARKS", value: UserData?.bookmarksCount },
  ];

  const details = [
    {
      label: "SAVED POSTS",
      value: UserData?.bookmarksCount,
      icon: Bookmark,
    },
  ];

  return (
    <>
      <div className=" bg-slate-100 p-2 sm:p-5">

        {/* Cover */}
        <div className="h-52 rounded-t-xl bg-gradient-to-r from-slate-900 via-blue-900 to-sky-700" />

        {/* Main profile container */}
        <div className="relative mx-auto -mt-24 max-w-7xl rounded-t-[35px] bg-white px-5 pb-10 pt-8 shadow-sm sm:px-10">

          {/* Profile header */}
          <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">

            {/* User information */}
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

              <img
                src={UserData?.photo}
                alt={UserData?.name}
                className="h-36 w-36 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-blue-100"
              />

              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {UserData?.name}
                </h1>

                <p className="text-lg text-slate-500 sm:text-xl">
                  {UserData?.username}
                </p>

                <div className="mt-2 flex w-fit items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                  <Users size={18} />
                  Route Posts member
                  <BadgeCheck size={16} />
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-3">
              {statistics.map((item) => (
                <div
                  key={item.label}
                  className="flex min-w-0 flex-col items-center justify-center rounded-3xl border border-slate-200 px-3 py-6 sm:min-w-44"
                >
                  <span className="text-xs font-bold text-slate-500 sm:text-sm">
                    {item.label}
                  </span>

                  <span className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Profile information */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">

            {/* About section */}
            <div className="min-h-60 rounded-3xl border border-slate-200 bg-slate-50 p-6 lg:col-span-2">

              <h2 className="mb-5 text-lg font-bold text-slate-800">
                About
              </h2>

              <div className="flex flex-col gap-4">

                <div className="flex items-center gap-3 text-slate-600">
                  <Mail size={21} />
                  <span className="text-base">
                    {UserData?.email}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <Users size={21} />
                  <span className="text-base">
                    Active on Route Posts
                  </span>
                </div>

              </div>
            </div>

            {/* Posts statistics */}
            <div className="flex flex-col gap-4">

              {details.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-3xl border border-blue-100 bg-blue-50/60 px-6 py-5 transition hover:shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <Icon size={17} className="text-blue-700" />

                      <span className="text-sm font-bold text-slate-700">
                        {item.label}
                      </span>
                    </div>

                    <p className="mt-3 text-3xl font-extrabold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                );
              })}

            </div>

          </div>
        </div>
      </div>
    </>
  );
}
