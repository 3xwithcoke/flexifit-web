/**
 * LoginForm: the form shown on /login.
 *
 * HOW A FORM WORKS IN THIS PROJECT (the other two forms follow the same steps)
 *
 *   1. A DTO class (lib/dto/login.dto.ts) lists the fields and their rules.
 *   2. classValidatorResolver(Dto), from the @hookform/resolvers package,
 *      turns those rules into a "resolver": the function react-hook-form
 *      calls to validate.
 *   3. useForm({ resolver }) gives you:
 *        register("email")   connects an <input> to the form
 *        handleSubmit(fn)    validates first, calls fn only if everything passes
 *        errors              the current error message for each field
 *   4. Each field is plain HTML: a <label>, an <input> and the error message.
 *
 * "use client" is required: useForm is a hook and the form reacts to typing.
 */
"use client";

// Polyfill that class-validator and class-transformer decorators rely on.
// It must load before any DTO class, so it is the first import.
import "reflect-metadata";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";

// Created once, outside the component, so it is not rebuilt on every render.
const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  // <LoginDto> types the form: register("emial") would be a compile error.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({ resolver });

  // Is the password shown as plain text? Flipped by the Show/Hide button.
  const [showPassword, setShowPassword] = useState(false);

  // Runs ONLY when validation passes. `data` holds the typed field values.
  // TODO: replace the alert with a real request, for example:
  //   await fetch("/api/login", { method: "POST", body: JSON.stringify(data) });
  const onValid = (data: LoginDto) => {
    // Never log a real password, not even while debugging.
    console.log("Login form values:", { ...data, password: "(hidden)" });
    alert("Ready to send to backend");
  };

  return (
    // noValidate switches off the browser's own popup bubbles, so our
    // messages are the only ones shown.
    <form noValidate className="flex flex-col gap-4" onSubmit={handleSubmit(onValid)}>
      {/* Every field is the same three parts: <label>, <input>, error message.
          htmlFor + id tie the label to the input (click the label, the input focuses).
          {...register("email")} connects the input to react-hook-form.
          aria-invalid turns the border red (see .text-input in globals.css).
          aria-describedby makes screen readers read the error together with the field.
          role="alert" makes screen readers announce the error when it appears.
          A placeholder is only an example. It disappears when you type, so it
          must never replace the label. */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-semibold">
          Email
        </label>
        <input
          id="email"
          className="text-input"
          type="email"
          placeholder="ada@example.com"
          autoComplete="email" // lets the browser and password managers autofill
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
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="password" className="text-sm font-semibold">
            Password
          </label>
          <Link href="/forget-password" className="link text-sm">
            Forgot password?
          </Link>
        </div>
        {/* `relative` lets the Show/Hide button sit on top of the input. */}
        <div className="relative">
          <input
            id="password"
            // pr-18 keeps typed text from running under the button.
            className="text-input pr-18"
            // A visible password is just a text input.
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="Your password"
            required
            aria-invalid={!!errors.password}
            aria-describedby="password-error"
            {...register("password")}
          />
          <button
            type="button" // without this, a button inside a form submits it
            onClick={() => setShowPassword(!showPassword)}
            // Screen readers hear "Show password" instead of just "Show".
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 min-w-16 cursor-pointer rounded-input px-4 text-sm font-semibold text-primary"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
        {errors.password && (
          <p id="password-error" role="alert" className="text-sm font-semibold text-danger">
            {errors.password.message}
          </p>
        )}
      </div>
      <button type="submit" className="btn btn-primary mt-2">
        Sign in
      </button>
    </form>
  );
}