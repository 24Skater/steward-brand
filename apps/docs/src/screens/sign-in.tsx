import { useId, useState, type FormEvent } from "react";
import { Lock, Mail } from "lucide-react";
import {
  AuthDivider,
  AuthForm,
  AuthLayout,
  Button,
  FormField,
  FormFieldRow,
  InputIcon,
  Pattern,
  TextLink,
} from "@steward-apps/ui";
import { Feature, type Note } from "../site/Explain";

export const notes: Note[] = [
  {
    id: "panel",
    title: "The brand side",
    text: "Navy, one pattern and a few words. It disappears on a phone, where the form needs the room.",
    uses: ["auth-layout", "pattern"],
  },
  {
    id: "fields",
    title: "Labels that stay",
    text: "The labels sit above the fields, so they're still there after typing. Press Sign in with an empty form to see how a mistake is explained.",
    uses: ["form", "input"],
  },
  {
    id: "submit",
    title: "It says it's working",
    text: "The button shows that it's busy and can't be pressed twice. Type any email and password to see it.",
    uses: ["button"],
  },
  {
    id: "link",
    title: "No password? No problem",
    text: "Volunteers who sign in twice a year forget passwords. An emailed link gets them in without a reset.",
    uses: ["auth-layout", "button"],
  },
];

const BUSY_MS = 1500;

const Panel = () => (
  <Feature id="panel" edge className="h-full">
    <div className="relative flex h-full flex-col justify-end bg-[#0d1b2e] p-10 text-[#f5eed8]">
      <Pattern name="arches" fade="bottom" className="text-primary opacity-30" />
      <p className="relative max-w-sm font-display text-display">
        Less time in the office. More time with people.
      </p>
    </div>
  </Feature>
);

export default function SignIn() {
  const id = useId();
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isBusy, setIsBusy] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = {
      email: form.get("email") ? undefined : "Type the email you use for church.",
      password: form.get("password") ? undefined : "Type your password.",
    };
    setErrors(next);
    if (next.email || next.password) return;
    setIsBusy(true);
    setTimeout(() => setIsBusy(false), BUSY_MS);
  };

  return (
    <AuthLayout className="min-h-[48rem]" panel={<Panel />}>
      <AuthForm
        heading="Welcome back"
        description="Sign in to your church."
        footer={
          <>
            New here? <TextLink href="#">Set up your church</TextLink>
          </>
        }
      >
        <form onSubmit={submit} noValidate>
          <Feature id="fields" className="grid gap-4">
            <FormField label="Email" htmlFor={`${id}-email`} error={errors.email}>
              <InputIcon
                id={`${id}-email`}
                name="email"
                icon={<Mail />}
                type="email"
                autoComplete="off"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email && `${id}-email-error`}
              />
            </FormField>
            <div>
              <FormFieldRow
                label="Password"
                htmlFor={`${id}-password`}
                aside={
                  <TextLink href="#" className="text-sm">
                    Forgot it?
                  </TextLink>
                }
              >
                <InputIcon
                  id={`${id}-password`}
                  name="password"
                  icon={<Lock />}
                  type="password"
                  autoComplete="off"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password && `${id}-password-error`}
                />
              </FormFieldRow>
              {errors.password && (
                <p id={`${id}-password-error`} role="alert" className="mt-1.5 text-sm text-danger">
                  {errors.password}
                </p>
              )}
            </div>
          </Feature>
          <Feature id="submit" className="mt-6">
            <Button type="submit" className="w-full" loading={isBusy}>
              Sign in
            </Button>
          </Feature>
        </form>
        <Feature id="link">
          <AuthDivider />
          <Button variant="outline" className="mt-4 w-full">
            Email me a link
          </Button>
        </Feature>
      </AuthForm>
    </AuthLayout>
  );
}
