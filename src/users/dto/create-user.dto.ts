import { Transform } from 'class-transformer';
import { truncates } from 'bcryptjs';
import {
  IsEmail,
  IsString,
  MaxLength,
  MinLength,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'bcryptPasswordLength', async: false })
class BcryptPasswordLengthConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    return typeof value === 'string' && !truncates(value);
  }

  defaultMessage(): string {
    return 'password must be no more than 72 UTF-8 bytes';
  }
}

export class CreateUserDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name!: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @IsString()
  @MinLength(8)
  @Validate(BcryptPasswordLengthConstraint)
  password!: string;
}
