import { useContext, useRef, useState } from "react";
import { Globe, Users, Lock, ChevronDown, ImagePlus, Send } from "lucide-react";
import { UserDataContext } from "../../context/UserDataContext";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreatePosts } from "../../services/Post.service";
import { TokenContext } from "../../context/TokenContext";
import axios from "axios";
import toast from "react-hot-toast";

type Visibility = "public" | "followers" | "onlyme";
type CreatePostType = {
  body: string | null;
};

export default function CreatePost() {
  const [visibility, setVisibility] = useState<Visibility>("public");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const visibilityOptions = [
    { value: "public", label: "Public", icon: Globe },
    { value: "followers", label: "Followers", icon: Users },
    { value: "onlyme", label: "Only me", icon: Lock },
  ] as const;

  const selectedOption = visibilityOptions.find(
    (option) => option.value === visibility,
  )!;
  const query = useQueryClient();

  const { UserData } = useContext(UserDataContext);
  const inputFile = useRef<HTMLInputElement | null>(null);
  const [ImgFile, setImgFile] = useState<File | null>(null);
  const { userToken } = useContext(TokenContext);
  const [ImgSrc, setImgSrc] = useState<string | null>(null);

  const { register, handleSubmit, reset } = useForm<CreatePostType>({
    defaultValues: {
      body: null,
    },
  });

  const fd = new FormData();

  const { mutate, isPending } = useMutation({
    mutationFn: () => CreatePosts(userToken!, fd),
    onSuccess: (data) => {
      toast.success(data.message);
      console.log(data);

      reset();
      setImgFile(null);
      query.invalidateQueries({ queryKey: ["postList"] });
      query.invalidateQueries({ queryKey: ["usePosts"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) toast.error(err.response?.data.message);
    },
  });

  function submitCreatePostForm(data: CreatePostType) {
    if (data.body) fd.append("body", data.body);
    if (ImgFile) {
      fd.append("image", ImgFile);
    }
    mutate();
  }

  return (
    <>
      <form
        onSubmit={handleSubmit(submitCreatePostForm)}
        className="w-full mx-auto max-w-xl rounded-2xl border mt-5
        border-gray-200 bg-white p-4 shadow-sm"
      >
        {/* Creator information */}
        <div className="flex items-center gap-3">
          <img
            src={UserData?.photo}
            alt=""
            className="h-12 w-12 rounded-full object-cover"
          />

          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-gray-800">{UserData?.name}</h3>

            {/* Privacy dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 rounded-md
                bg-gray-100 px-2 py-1 text-xs
                text-gray-600 hover:bg-gray-200"
              >
                <selectedOption.icon size={14} />
                {selectedOption.label}
                <ChevronDown size={14} />
              </button>

              {isDropdownOpen && (
                <div
                  className="absolute left-0 top-full z-10
                mt-2 w-36 rounded-lg border
                bg-white p-1 shadow-lg"
                >
                  {visibilityOptions.map((option) => {
                    const Icon = option.icon;

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => {
                          setVisibility(option.value);
                          setIsDropdownOpen(false);
                        }}
                        className="flex w-full items-center gap-2
                        rounded-md px-3 py-2 text-sm
                        text-gray-700 hover:bg-gray-100"
                      >
                        <Icon size={16} />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Post textarea */}
        <textarea
          {...register("body")}
          placeholder={`What's on your mind , ${UserData?.name} ?`}
          rows={4}
          className="mt-4 w-full resize-none border-0
          border-b border-gray-200 pb-4
          text-gray-700 outline-none
          placeholder:text-gray-400
          focus:border-blue-500 focus:ring-0"
        />

        {/* Selected image */}

        {ImgFile && (
          <>
            <div
              className="mt-3 flex items-center justify-between
          rounded-lg bg-gray-50 p-2 text-sm"
            >
              <span className="truncate text-gray-600">{ImgFile.name}</span>

              <button
                type="button"
                onClick={() => {
                  setImgFile(null);
                  if (inputFile.current) {
                    inputFile.current.value = "";
                  }
                }}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
            <div>
              {ImgSrc && (
                <img src={ImgSrc} alt={ImgFile.name} className="w-full" />
              )}
            </div>
          </>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between pt-4">
          {/* Upload image */}
          <div>
            <input
              ref={inputFile}
              onChange={(e) => {
                if (e.target && e.target.files) {
                  setImgFile(e.target.files?.[0]);
                  const url = URL.createObjectURL(e.target.files?.[0]);
                  setImgSrc(url);
                }
              }}
              type="file"
              accept="image/*"
              hidden
            />
            <button
              onClick={() => inputFile.current?.click()}
              type="button"
              className="flex items-center gap-2 rounded-lg
              px-3 py-2 text-gray-500
              hover:bg-gray-100"
            >
              <ImagePlus size={19} />
              <span className="text-sm">Image</span>
            </button>
          </div>

          {/* Submit post */}
          <button
            disabled={isPending}
            type="submit"
            className="flex items-center gap-2 rounded-lg
            bg-blue-600 px-5 py-2
            text-sm font-medium text-white
            hover:bg-blue-700
            disabled:cursor-not-allowed
            disabled:opacity-40 transition"
          >
            <Send size={17} />
            Post
          </button>
        </div>
      </form>
    </>
  );
}
