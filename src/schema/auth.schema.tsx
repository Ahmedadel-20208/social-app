import * as z from 'zod';

export const signupSchema = z.object({

    name : z.string().nonempty({ message: "Name is required" })
    .min(3, { message: "Name must be at least 3 characters long" })
    .max(20, { message: "Name must not exceed 20 characters" }),

    username : z.string().nonempty({ message: "Username is required" })
    .min(3, { message: "Username must be at least 3 characters long" })
    .max(20, { message: "Username must not exceed 20 characters" }),


    email : z.string().nonempty({ message: "Email is required" })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: "Invalid email address" }),


    dateOfBirth : z.string().nonempty({ message: "Date of birth is required" })
    .refine((value) => {
        const currentYear = new Date().getFullYear();
        const birthYear = new Date(value).getFullYear();
        const age = currentYear - birthYear;
        return age >= 20;
      }, { message: "You must be at least 20 years old" }),

    
    gender : z.enum(["male", "female"], { message: "Value must be male or female" }),

    password : z.string().nonempty({ message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character" }),

    rePassword :z.string().nonempty({ message: "Confirm password is required" })
   
}).refine((data) =>{
        return data.password === data.rePassword;
},{path: ["rePassword"], message: "rePassword not match password" })

export const loginSchema = z.object({

    email : z.string().nonempty({ message: "Email is required" })
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: "Invalid email address" }),

    password : z.string().nonempty({ message: "Password is required" })
    .min(8, { message: "Password must be at least 8 characters long" })
    .regex( /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, { message: "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character" }),

   
})