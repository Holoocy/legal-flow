import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Scale, Shield, Mail } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Hero illustration */}
        <div className="hidden lg:flex flex-col justify-center space-y-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-12 w-12 rounded-xl bg-indigo-600 flex items-center justify-center">
                <Scale className="h-7 w-7 text-white" />
              </div>
              <span className="text-3xl tracking-tight text-indigo-950">LegalFlow</span>
            </div>
            <h1 className="text-4xl text-slate-900 leading-tight">
              Intelligent Legal Operations Management
            </h1>
            <p className="text-slate-600 text-lg">
              Streamline litigation, contracts, and compliance with AI-powered automation for enterprise legal teams.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-4 p-4 bg-white rounded-xl border border-slate-200">
              <div className="h-10 w-10 rounded-lg bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <Shield className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <div className="text-slate-900 mb-1">Bank-Grade Security</div>
                <div className="text-sm text-slate-600">
                  Enterprise encryption and compliance standards
                </div>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-4 bg-white rounded-xl border border-slate-200">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                <Scale className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <div className="text-slate-900 mb-1">AI-Powered Insights</div>
                <div className="text-sm text-slate-600">
                  Automated risk detection and deadline management
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Login form */}
        <Card className="border-slate-200 shadow-xl">
          <CardHeader className="space-y-2">
            <div className="lg:hidden flex items-center space-x-3 mb-4">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                <Scale className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl tracking-tight text-indigo-950">LegalFlow</span>
            </div>
            <CardTitle className="text-slate-900">Sign in to your account</CardTitle>
            <CardDescription>Enter your credentials to access the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="legal@yourbank.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button
                    type="button"
                    className="text-sm text-indigo-600 hover:text-indigo-700"
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11"
                  required
                />
              </div>

              <Button type="submit" className="w-full h-11 bg-indigo-600 hover:bg-indigo-700">
                Sign in
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-slate-500">Or continue with</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                className="w-full h-11"
                onClick={onLogin}
              >
                <Mail className="mr-2 h-4 w-4" />
                Sign in with Microsoft Outlook
              </Button>
            </form>

            <div className="mt-6 text-center text-sm text-slate-500">
              Protected by enterprise-grade security
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
