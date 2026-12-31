/**
 * ForgetPasswordDto: the single field of the forget-password form.
 * See login.dto.ts for an explanation of DTOs and decorators.
 */
import { IsEmail } from "class-validator";

export class ForgetPasswordDto {
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";
}