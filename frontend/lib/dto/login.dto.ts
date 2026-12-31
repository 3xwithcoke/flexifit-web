/**
 * LoginDto: the fields of the login form and the rules for each one.
 *
 * DTO = Data Transfer Object: a class that describes the shape of some data.
 * Each @Decorator above a property is one validation rule from
 * class-validator. The `message` is the text shown under the field.
 *
 * The same class can be reused on a NestJS backend, so the browser and the
 * server check the data with identical rules.
 *
 * `= ""` gives every field a starting value, which TypeScript's strict mode
 * requires for class properties.
 *
 * All available decorators: https://github.com/typestack/class-validator#validation-decorators
 */
import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginDto {
  // First argument {} = email options (none). Second = our message.
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  // Login only checks that something was typed. Strength rules belong on
  // the register form: an old account may have a password older than them.
  @IsNotEmpty({ message: "Enter your password." })
  password = "";
}