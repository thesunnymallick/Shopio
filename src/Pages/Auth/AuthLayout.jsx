import React from "react";
import { FcGoogle } from "react-icons/fc";
import Button from "../../Components/ui/Button";
import Logo from "../../Components/ui/Logo";
import photo from "../../images/home/login.webp";
import photoAvif from "../../images/home/login.avif";

// Photo on the left, form on the right. Phones see only the form. Leave out
// "onGoogle" to hide the Google button.
function AuthLayout({ title, text, error, busy, onGoogle, children }) {
  return (
    <main className="tw min-h-dvh bg-white lg:grid lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <picture className="contents">
          <source type="image/avif" srcSet={photoAvif} />
          {/* "lazy" so phones, which don't show it, don't download it */}
          <img
            src={photo}
            alt=""
            loading="lazy"
            className="sticky top-0 h-dvh w-full object-cover object-[50%_35%]"
          />
        </picture>
        <Logo className="absolute top-10 left-12 text-white" />
      </div>

      <div className="flex flex-col">
        <div className="flex h-[60px] items-center border-b border-line px-4 lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto flex w-full max-w-[432px] flex-1 flex-col px-4 py-10 lg:justify-center">
          <h1 className="text-[32px] leading-tight font-medium">{title}</h1>
          <p className="mt-2 mb-8 text-mute">{text}</p>

          {onGoogle && (
            <>
              <Button
                variant="outline"
                className="w-full"
                disabled={busy}
                onClick={onGoogle}
              >
                <FcGoogle size={20} aria-hidden />
                Continue with Google
              </Button>

              <div className="my-6 flex items-center gap-4 text-sm text-mute">
                <span className="h-px flex-1 bg-line" />
                or
                <span className="h-px flex-1 bg-line" />
              </div>
            </>
          )}

          <div role="alert">
            {error && (
              <p className="mb-5 rounded-lg border-[1.5px] border-sale px-4 py-3 text-sm text-sale">
                {error}
              </p>
            )}
          </div>

          {children}
        </div>
      </div>
    </main>
  );
}

export default AuthLayout;
