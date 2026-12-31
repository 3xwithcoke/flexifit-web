/**
 * RegisterDto: the fields of the register form and the rules for each one.
 * See login.dto.ts for an explanation of DTOs and decorators.
 */
import { IsEmail, IsNotEmpty, Matches, MinLength } from "class-validator";
import { Match } from "./match.decorator";

export class RegisterDto {
  @IsNotEmpty({ message: "Enter your full name." })
  name = "";

  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  // Two rules on one field. Change 8 (and the hint in RegisterForm.tsx) to
  // adjust the minimum length.
  // The regular expression reads: "contains a letter" AND "contains a digit".
  //   (?=.*[A-Za-z])  look ahead for any letter
  //   (?=.*\d)        look ahead for any digit
  @Matches(/^(?=.*[A-Za-z])(?=.*\d)/, {
    message: "Use at least one letter and one number.",
  })
  @MinLength(8, { message: "Use at least 8 characters." })
  password = "";

  // Custom rule from match.decorator.ts: must equal the `password` field.
  @Match("password", { message: "Passwords don't match." })
  confirmPassword = "";
}