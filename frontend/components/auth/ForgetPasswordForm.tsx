/**
 * ForgetPasswordForm: the form shown on /forget-password.
 *
 * The smallest of the three forms: one field. A good file to copy when you
 * need a new form. Same four steps as LoginForm.tsx.
 * The rules live in lib/dto/forget-password.dto.ts.
 */
"use client";

// Polyfill that class-validator and class-transformer decorators rely on.
// It must load before any DTO class, so it is the first import.
import "reflect-metadata";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({ resolver });

  // Runs ONLY when validation passes.
  // TODO: replace the alert with a real request to your backend.
  const onValid = (data: ForgetPasswordDto) => {
    console.log("Forget password form values:", data);
    alert("Ready to send to backend");
  };

  return (
    <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit(onValid)}>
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
      <button type="submit" className="btn btn-primary mt-2">
        Send reset link
      </button>
    </form>
  );
}