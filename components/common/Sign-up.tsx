"use client";

import { useState, Activity } from "react";
import { useRouter } from "next/navigation";
// Library
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  IconBrandGoogleFilled,
  IconBrandGithubFilled,
} from "@tabler/icons-react";
import { Spinner } from "../ui/spinner"; // loading indicator
import { User, Mail, Lock, Eye, EyeOff } from "lucide-react"; // icons

import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignUpFormType, signUpFormSchema } from "@/shared/schemas/forms";

import { signUpAction } from "@/actions/auth";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter(); // Navigatation
  // TO handle Form
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignUpFormType>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      agreeToTerms: false,
    },
  });

  const SignUp = async (data: SignUpFormType) => {
    try {
      const res = await signUpAction(data);
      console.log(res);
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(SignUp)}>
      <FieldGroup className="p-1 gap-4">
        {/* Social Logins */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="lg"
            className="flex-1 flex items-center justify-center gap-2"
          >
            <IconBrandGoogleFilled className="text-secondary-foreground" />
            Google
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="flex-1 flex items-center justify-center gap-2"
          >
            <IconBrandGithubFilled className="text-secondary-foreground" />
            Github
          </Button>
        </div>

        {/* Full Name */}
        <Controller
          name="fullName"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Full Name</FieldLabel>
              <div className="flex items-center gap-2 border border-input rounded-md px-3 focus-within:ring-2 focus-within:ring-ring">
                <User className="h-5 w-5 text-gray-400 shrink-0" />
                <Input
                  {...field}
                  placeholder="John Doe"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                />
              </div>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Email</FieldLabel>
              <div className="flex items-center gap-2 border border-input rounded-md px-3 focus-within:ring-2 focus-within:ring-ring">
                <Mail className="h-5 w-5 text-gray-400 shrink-0" />
                <Input
                  {...field}
                  type="email"
                  placeholder="johndoe@example.com"
                  autoComplete="email"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                />
              </div>
              <FieldError errors={[fieldState.error]} />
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
              <div className="flex items-center gap-2 rounded-md px-3 border border-input focus-within:ring-2 focus-within:ring-ring">
                <Lock className="h-5 w-5 text-gray-400 shrink-0" />
                <Input
                  {...field}
                  type={showPassword ? "text" : "password"}
                  placeholder="Strong password here"
                  autoComplete="new-password"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                  className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0 px-0"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-gray-700 shrink-0"
                >
                  {!showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        {/* Agree To Terms */}
        <Controller
          name="agreeToTerms"
          control={control}
          defaultValue={false}
          render={({ field, fieldState }) => (
            <div>
              <div className="flex items-center gap-1.5">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                />
                <FieldLabel className="text-sm">
                  I agree to the{" "}
                  <Link
                    href="/terms"
                    className="hover:text-secondary-foreground hover:underline"
                  >
                  Terms & Conditions
                  </Link>
                </FieldLabel>
              </div>
              <FieldError errors={[fieldState.error]} className="mt-2" />
            </div>
          )}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full text-md mt-4"
          size="lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <Activity>
              <Spinner />
              <span className="ml-2">Creating account...</span>
            </Activity>
          ) : (
            "Sign Up"
          )}
        </Button>

        <p className="text-sm text-center">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="hover:text-secondary-foreground hover:underline"
          >
            Sign In
          </Link>
        </p>
      </FieldGroup>
    </form>
  );
}
