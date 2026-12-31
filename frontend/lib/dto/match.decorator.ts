/**
 * @Match: a custom class-validator decorator.
 *
 * class-validator has no built-in rule for "this field must equal that
 * field", so this file adds one. Usage:
 *
 *   @Match("password", { message: "Passwords don't match." })
 *   confirmPassword = "";
 *
 * Copy this file as a starting point when you need your own rule.
 */
import { registerDecorator, type ValidationOptions } from "class-validator";

/** Fails unless the decorated property equals `property` on the same object. */
export function Match(property: string, options?: ValidationOptions) {
  // A decorator is a function that receives the class and the property name
  // it was written above.
  return (object: object, propertyName: string) =>
    registerDecorator({
      name: "match", // shows up as the error type
      target: object.constructor, // the DTO class
      propertyName, // the decorated field, e.g. "confirmPassword"
      constraints: [property], // the field to compare with, e.g. "password"
      options, // carries the custom message
      validator: {
        // `value` is the decorated field's value. `args.object` is the whole
        // DTO, which is how the other field can be read. Return true = valid.
        validate: (value, args) =>
          value === (args?.object as Record<string, unknown>)[property],
      },
    });
}