/**
 * RegisterForm: the form shown on /register.
 *
 * Same four steps as LoginForm.tsx (read the comments there first).
 * The rules live in lib/dto/register.dto.ts.
 *
 * TO ADD A FIELD (example: phone number)
 *   1. In register.dto.ts add:   @IsNotEmpty({ message: "Enter your phone." })  phone = "";
 *   2. Below: copy one field block (label + input + error) and change "name" to "phone".
 */
"use client";

// Polyfill that class-validator and class-transformer decorators rely on.
// It must load before any DTO class, so it is the first import.
import "reflect-metadata";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import { PasswordStrength } from "./PasswordStrength";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterDto>({ resolver });

  // useWatch re-renders this component whenever the password changes, so the
  // strength meter can follow along while the user types.
  const password = useWatch({ control, name: "password" }) ?? "";

  // One Show/Hide switch per password field (see LoginForm.tsx).
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // Runs ONLY when validation passes.
  // TODO: replace the alert with a real request to your backend.
  // Never send confirmPassword to the server; it only exists for the check here.
  const onValid = (data: RegisterDto) => {
    console.log("Register form values:", { ...data, password: "(hidden)", confirmPassword: "(hidden)" });
    alert("Ready to send to backend");
  };

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit(onValid)}>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-semibold">
          Full name
        </label>
        <input
          id="name"
          className="text-input"
          placeholder="Ada Lovelace"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby="name-error"
          {...register("name")}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.name.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          className="text-input"
          type="email"
          placeholder="ada@example.com"
          autoComplete="email"
          inputMode="email" // phones show the keyboard with @ and .
          autoCapitalize="none"
          spellCheck={false}
          required // announced as "required"; noValidate keeps the browser popups off
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.email.message}
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-semibold">
          Password
        </label>
        <div className="relative">
          <input
            id="password"
            className="text-input pr-18"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password" // tells password managers to offer a new password
            placeholder="Create a password"
            required
            aria-invalid={!!errors.password}
            // Read the meter's text ("Password strength: Good") and the hint or
            // error together with this field.
            aria-describedby="password-strength password-note"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 min-w-16 cursor-pointer rounded-input px-4 text-sm font-semibold text-primary"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        <PasswordStrength id="password-strength" password={password} />
        {/* The error replaces the hint. Both use the same id, so the input's
            aria-describedby always points at the one that is shown. */}
        {errors.password ? (
          <p id="password-note" role="alert" className="text-sm font-semibold text-danger">
            {errors.password.message}
          </p>
        ) : (
          <p id="password-note" className="text-sm text-ink-soft">
            8 or more characters, with a letter and a number.
          </p>
        )}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirmPassword" className="text-sm font-semibold">
          Confirm password
        </label>
        <div className="relative">
          <input
            id="confirmPassword"
            className="text-input pr-18"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            placeholder="Type it again"
            required
            aria-invalid={!!errors.confirmPassword}
            aria-describedby="confirmPassword-error"
            {...register("confirmPassword")}
          />
          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
            aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
            className="absolute inset-y-0 right-0 min-w-16 cursor-pointer rounded-input px-4 text-sm font-semibold text-primary"
          >
            {showConfirm ? "Hide" : "Show"}
          </button>
        </div>
        {errors.confirmPassword && (
          <p id="confirmPassword-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary mt-2">
        Create account
      </button>
    </form>
  );
}