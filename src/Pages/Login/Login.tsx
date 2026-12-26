import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../schema/auth.schema";
import type { Formvalue } from "../../types/auth.type";
import { logIn } from "../../services/Auth.service";
import { Spinner } from "@heroui/react";
import { toast } from "react-hot-toast/headless";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { TokenContext } from "../../context/TokenContext";

export default function Login() {
  const { setToken } = useContext(TokenContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Pick<Formvalue, "email" | "password">>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
    resolver: zodResolver(loginSchema),
  });

  async function submitLoginForm(data: Pick<Formvalue, "email" | "password">) {
    try {
      const response = await logIn(data);
      console.log(response);
      setToken(response.data.token);
      localStorage.setItem('userToken', response.data.token);

      toast.success(response.message, {
        duration: 2000,
      });

      setTimeout(() => {
        navigate("/Feed");
      }, 2000);
    } catch (error) {
      if (axios.isAxiosError(error))
        toast.error(error.response?.data?.message, { duration: 2000 });
    }
  }
  return (
    <>
      <h1 className="font-semibold text-2xl mt-3">Log in to Route Posts</h1>
      <p className="text-slate-400 text-sm ">
        Log in and continue your social journey.
      </p>
      <form onSubmit={handleSubmit(submitLoginForm)}>
        <div className="mt-3 mb-3">
          <Input
            {...register("email")}
            type="email"
            fullWidth
            placeholder="Enter your email"
          />
          {errors.email && (
            <div className="bg-red-100 text-red-500 text-sm p-1">
              <p>{errors.email?.message}</p>
            </div>
          )}
        </div>
        <div className=" mb-3">
          <Input
            {...register("password")}
            type="password"
            fullWidth
            placeholder="Enter your password"
          />
          {errors.password && (
            <div className="bg-red-100 text-red-500 text-sm p-1">
              <p>{errors.password?.message}</p>
            </div>
          )}
        </div>

        <Button type="submit" fullWidth className="bg-main">
          {isSubmitting ? (
            <div className="flex items-center justify-content">
              <Spinner className="text-white" />
              <span>loading...</span>
            </div>
          ) : (
            <span> Log In</span>
          )}
        </Button>
      </form>
    </>
  );
}
