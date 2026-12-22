import { useId } from "react";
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

/** Takes the full window in an app. The panel hides on small screens. */
export function SignIn() {
  const id = useId();
  return (
    <AuthLayout
      className="min-h-0 w-full"
      panel={
        <div className="relative flex h-full flex-col justify-end bg-[#0d1b2e] p-10 text-[#f5eed8]">
          <Pattern name="arches" fade="bottom" className="text-primary opacity-30" />
          <p className="relative max-w-xs font-display text-h1">
            Less time in the office. More time with people.
          </p>
        </div>
      }
    >
      <AuthForm
        heading="Welcome back"
        description="Sign in to your church."
        footer={
          <>
            New here? <TextLink href="#SignIn">Set up your church</TextLink>
          </>
        }
      >
        <FormField label="Email" htmlFor={`${id}-email`}>
          <InputIcon id={`${id}-email`} icon={<Mail />} type="email" autoComplete="username" />
        </FormField>
        <FormFieldRow
          label="Password"
          htmlFor={`${id}-password`}
          aside={
            <TextLink href="#SignIn" className="text-sm">
              Forgot it?
            </TextLink>
          }
        >
          <InputIcon
            id={`${id}-password`}
            icon={<Lock />}
            type="password"
            autoComplete="current-password"
          />
        </FormFieldRow>
        <Button className="w-full">Sign in</Button>
        <AuthDivider />
        <Button variant="outline" className="w-full">
          Email me a link
        </Button>
      </AuthForm>
    </AuthLayout>
  );
}
