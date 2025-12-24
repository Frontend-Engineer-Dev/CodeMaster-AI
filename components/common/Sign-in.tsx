"use client";

import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  IconBrandGoogleFilled,
  IconBrandGithubFilled,
} from "@tabler/icons-react";

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInFormSchema, SignInFormType } from "@/shared/schemas/forms";

export default function SignInForm() {
  const { handleSubmit, control } = useForm<SignInFormType>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const handleSignIn = handleSubmit(async (data: SignInFormType) => {
    console.log(data);
  });

  return (
    <form onSubmit={handleSignIn}>
      <FieldGroup className="p-3 gap-6">
        {/* Social Media Logins*/}
        <Field orientation="horizontal" className="flex gap-2">
          <Button
            variant="outline"
            size={"lg"}
            className="grow flex items-center justify-center gap-2"
          >
            <IconBrandGoogleFilled className="text-secondary-foreground" />
            Google
          </Button>

          <Button
            variant="outline"
            size={"lg"}
            className="grow flex items-center justify-center gap-2"
          >
            <IconBrandGithubFilled className="text-secondary-foreground" />
            Github
          </Button>
        </Field>

        {/* Email */}
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Email</FieldLabel>
              <Input
                {...field}
                placeholder="johndoe@example.com"
                autoComplete="email"
                className={`${fieldState.invalid ? "border-destructive" : ""} p-5`}
              />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Password</FieldLabel>
              <Input
                {...field}
                type="password"
                placeholder="johndoe2050"
                className={`${fieldState.invalid ? "border-destructive" : ""} p-5`}
                autoComplete="current-password"
              />
              <FieldError>{fieldState.error?.message}</FieldError>
            </Field>
          )}
        />

        {/* Remember Me */}
        <Controller
          name="rememberMe"
          control={control}
          render={({ field, fieldState }) => (
            <Field
              orientation="horizontal"
              className="flex justify-between items-center"
              data-invalid={fieldState.invalid}
            >
              <div className="flex items-center space-x-2.5">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
                <FieldLabel>Remember Me</FieldLabel>
                <FieldError>{fieldState.error?.message}</FieldError>
              </div>
              <p className="text-sm hover:text-secondary-foreground my-0">
                <Link href="/forget-password">Forgot password?</Link>
              </p>
            </Field>
          )}
        />

        {/* Submit Button */}
        <Button type="submit" className="w-full text-md" size="lg">
          Sign In
        </Button>

        <p className="text-sm text-center">
          Don't have an account?{" "}
          <Link href="/sign-up" className="hover:text-secondary-foreground hover:underline">
            Sign Up
          </Link>
        </p>
      </FieldGroup>
    </form>
  );
}
