import { Button } from "@heroui/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ImagePlus, Send } from "lucide-react";
import React, { useContext, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { TokenContext } from "../../context/TokenContext";
import toast from "react-hot-toast";
import axios from "axios";
import { CreateComment as createCommentRequest } from "../../services/Comment.service";

type CreateCommentType = {
  content: string | null;
};

export default function CreateComment({ postId }: { postId: string }) {
  const inputFile = useRef<HTMLInputElement | null>(null);
  const [ImgFile, setImgFile] = useState<File | null>(null);
  const { userToken } = useContext(TokenContext);
  const fd = new FormData();
  const query = useQueryClient();

  const { register, handleSubmit, reset } = useForm<CreateCommentType>({
    defaultValues: {
      content: null,
    },
  });
  function submitCommenForm(data: CreateCommentType) {
    console.log("content", data.content);
    console.log("imgfile", ImgFile);

    if (data.content) fd.append("content", data.content);
    if (ImgFile) fd.append("image", ImgFile);
    mutate();
  }

  function getImgFile(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target && e.target.files) setImgFile(e.target.files?.[0]);
  }

  const { mutate, data, isPending } = useMutation({
    mutationFn: () => {
      console.log("PostID", postId);
      console.log("Token", userToken);
      console.log("FUN", fd);
      return createCommentRequest(userToken!, postId, fd);
    },
    onSuccess: (data: any) => {
      toast.success(data.message);
      reset();
      setImgFile(null);
      query.invalidateQueries({ queryKey: ["PostComments", postId] });
      query.invalidateQueries({ queryKey: ["postList"] });
      query.invalidateQueries({ queryKey: ["usePosts"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) toast.error(err.response?.data.message);
    },
  });
  console.log(data);

  return (
    <>
      <form
        onSubmit={handleSubmit(submitCommenForm)}
        className="w-full rounded-2xl border border-gray-200
        bg-slate-100 p-3 shadow-sm
        focus-within:border-blue-500
        transition-all"
      >
        <textarea
          {...register("content")}
          placeholder="Write a comment..."
          rows={3}
          className="w-full resize-none border-0 outline-none
          text-sm text-gray-700 placeholder-gray-400
          focus:ring-0"
        />

        <div
          className="flex items-center justify-between border-t
        border-gray-100 pt-3"
        >
          {/* Image upload */}
          <div>
            <input
              ref={inputFile}
              onChange={getImgFile}
              type="file"
              accept="image/*"
              hidden
            />

            <button
              onClick={() => inputFile.current?.click()}
              type="button"
              className="flex items-center gap-2 rounded-lg
              px-3 py-2 text-gray-500
              hover:bg-gray-100 transition"
            >
              <ImagePlus size={19} />
              <span className="text-sm">Image</span>
            </button>
          </div>

          {/* Submit */}
          <Button
            type="submit"
            isDisabled={isPending}
            className="flex items-center gap-2 rounded-full
            bg-blue-600 text-white
            hover:bg-blue-700
            disabled:opacity-40
            disabled:cursor-not-allowed
            transition"
          >
            <Send size={10} />
          </Button>
        </div>
      </form>
    </>
  );
}
