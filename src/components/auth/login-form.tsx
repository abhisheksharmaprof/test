"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Gem } from "lucide-react";
import { GoogleIcon } from "@/components/icons/google-icon";

export function LoginForm() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="mx-auto max-w-sm w-full shadow-2xl">
        <CardHeader className="text-center">
          <div className="inline-block bg-primary text-primary-foreground p-3 rounded-full mb-4 mx-auto w-fit">
            <Gem className="h-8 w-8" />
          </div>
          <CardTitle className="text-3xl font-headline">TemplateGenius</CardTitle>
          <CardDescription>
            Sign in to create and manage your document templates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <Button variant="outline" className="w-full" asChild>
              <Link href="/dashboard">
                <GoogleIcon className="mr-2 h-4 w-4" />
                Login with Google
              </Link>
            </Button>
            <p className="px-8 text-center text-xs text-muted-foreground">
              By clicking continue, you agree to our{" "}
              <Link
                href="#"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="#"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
