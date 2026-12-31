/**
 * PasswordStrength: the four-bar meter under the password field on /register.
 *
 *   [====][====][    ][    ]  Fair
 *
 * ACCESSIBILITY
 *   - The bars are decoration (aria-hidden). The WORD next to them carries
 *     the meaning, so nobody has to tell the colours apart.
 *   - role="status" makes screen readers announce the word when it changes
 *     ("Password strength: Good"), without interrupting what they are reading.
 *     It only changes when the level changes, not on every key press.
 *   - RegisterForm links the input to this text with aria-describedby.
 */
import { passwordStrength } from "@/lib/password-strength";

// Index = score. Each level has a word and a bar colour.
const levels = [
  { label: "", bar: "" },
  { label: "Too weak", bar: "bg-danger" },
  { label: "Fair", bar: "bg-primary" },
  { label: "Good", bar: "bg-primary" },
  { label: "Strong", bar: "bg-success" },
];

export function PasswordStrength({ id, password }: { id: string; password: string }) {
  const score = passwordStrength(password);
  const { label, bar } = levels[score];

  return (
    <div className="flex items-center gap-3">
      <div aria-hidden className="flex flex-1 gap-1.5">
        {[1, 2, 3, 4].map((step) => (
          <span
            key={step}
            // A bar is coloured when the score has reached it, grey otherwise.
            className={`h-1.5 flex-1 rounded-full transition-colors duration-150 ${
              step <= score ? bar : "bg-ink/10"
            }`}
          />
        ))}
      </div>
      {/* The element stays on the page even when empty: a live region must
          already exist for its later changes to be announced.
          `sr-only` hides the prefix visually but keeps it for screen readers. */}
      <p id={id} role="status" className="min-w-[72px] text-right text-sm font-semibold text-ink-soft">
        {label && <span className="sr-only">Password strength: </span>}
        {label}
      </p>
    </div>
  );
}