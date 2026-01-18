'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const router = useRouter();
  const loginArt = PlaceHolderImages.find((p) => p.id === 'login-art');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold font-headline">Welcome to FutureSaver</h1>
            <p className="text-balance text-muted-foreground">
              Enter your credentials to access your financial dashboard
            </p>
          </div>

          <Tabs defaultValue="email" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="mobile">Mobile</TabsTrigger>
            </TabsList>
            <form onSubmit={handleLogin}>
              <TabsContent value="email">
                <Card className="bg-transparent border-none shadow-none">
                  <CardContent className="space-y-4 p-0 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="m@example.com" required />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <Label htmlFor="password">Password</Label>
                        <Link
                          href="#"
                          className="ml-auto inline-block text-sm underline"
                        >
                          Forgot your password?
                        </Link>
                      </div>
                      <Input id="password" type="password" required />
                    </div>
                  </CardContent>
                  <CardFooter className="p-0 pt-4">
                    <Button type="submit" className="w-full">
                      Sign in
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
              <TabsContent value="mobile">
                <Card className="bg-transparent border-none shadow-none">
                  <CardContent className="space-y-4 p-0 pt-4">
                    <div className="space-y-2">
                      <Label htmlFor="mobile">Mobile Number</Label>
                      <Input id="mobile" type="tel" placeholder="+91 12345 67890" required />
                    </div>
                    <div className="space-y-2">
                       <Label htmlFor="otp">Password / OTP</Label>
                      <Input id="otp" type="text" required />
                    </div>
                  </CardContent>
                  <CardFooter className="p-0 pt-4">
                    <Button type="submit" className="w-full">
                      Sign in
                    </Button>
                  </CardFooter>
                </Card>
              </TabsContent>
            </form>
          </Tabs>

          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="#" className="underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:block">
        {loginArt && (
          <Image
            src={loginArt.imageUrl}
            alt="Abstract financial art"
            width="1000"
            height="1200"
            className="h-full w-full object-cover dark:brightness-[0.3]"
            data-ai-hint={loginArt.imageHint}
          />
        )}
      </div>
    </div>
  );
}
