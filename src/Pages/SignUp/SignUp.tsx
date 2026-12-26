import { Input } from "@heroui/react";
import { Select, ListBox } from "@heroui/react";
import { Button } from "@heroui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signupSchema } from "../../schema/auth.schema";
import type { Formvalue } from "../../types/auth.type";
import { signUp } from "../../services/Auth.service";
import { Spinner } from "@heroui/react";
import { toast } from "react-hot-toast/headless";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
  } = useForm<Formvalue>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      dateOfBirth: "",
      gender: "male",
      password: "",
      rePassword: "",
    },
    mode: "onBlur",
    resolver: zodResolver(signupSchema),
  });

  async function submitSignUpForm(data: Formvalue) {
    try {
      const response = await signUp(data);
      console.log(response);

      

      toast.success(response.message, {
        duration: 2000,
      });

      setTimeout(() => {
        navigate("/auth/login");
      }, 2000);
    } catch (error) {
      if (axios.isAxiosError(error))
        toast.error(error.response?.data?.message, { duration: 2000 });
    }
  }
  return (
    <>
      <h1 className="font-semibold text-2xl mt-3">Create a new account</h1>
      <p className="text-slate-400 text-sm ">It is quick and easy</p>
      <form onSubmit={handleSubmit(submitSignUpForm)}>
        <div className="mt-3 mb-3">
          <Input
            {...register("name")}
            type="text"
            fullWidth
            placeholder="Enter your name"
          />
          {errors.name && (
            <div className="bg-red-100 text-red-500 text-sm p-1">
              <p>{errors.name?.message}</p>
            </div>
          )}
        </div>
        <div className=" mb-3">
          <Input
            {...register("username")}
            type="text"
            fullWidth
            placeholder="Enter your username"
          />
          {errors.username && (
            <div className="bg-red-100 text-red-500 text-sm p-1">
              <p>{errors.username?.message}</p>
            </div>
          )}
        </div>
        <div className=" mb-3">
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
        <Controller
          name="gender"
          control={control}
          render={({ field }) => {
            return (
              <div className="mb-3">
                <Select
                  {...field}
                  className="w-full"
                  placeholder="Select Gender"
                  variant="primary"
                >
                  <Select.Trigger>
                    <Select.Value />
                    <Select.Indicator />
                  </Select.Trigger>
                  <Select.Popover>
                    <ListBox>
                      <ListBox.Item id="male" textValue="Male">
                        Male
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                      <ListBox.Item id="female" textValue="Female">
                        Female
                        <ListBox.ItemIndicator />
                      </ListBox.Item>
                    </ListBox>
                  </Select.Popover>
                </Select>
              </div>
            );
          }}
        />

        <div className=" mb-3">
          <Input
            {...register("dateOfBirth")}
            type="date"
            fullWidth
            placeholder="Enter your date of birth date"
          />
          {errors.dateOfBirth && (
            <div className="bg-red-100 text-red-500 text-sm p-1">
              <p>{errors.dateOfBirth?.message}</p>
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
        <div className=" mb-3">
          <Input
            {...register("rePassword")}
            type="password"
            fullWidth
            placeholder=" Enter your Confirm repassword "
          />
          {errors.rePassword && (
            <div className="bg-red-100 text-red-500 text-sm p-1">
              <p>{errors.rePassword?.message}</p>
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
            <span> Create New Account</span>
          )}
        </Button>
      </form>
    </>
  );
}
