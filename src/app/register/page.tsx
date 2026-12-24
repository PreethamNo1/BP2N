'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { BusinessType, Role } from '@/types';
import { signUpUser } from '@/lib/api';
import SpecularButton from '@/components/reactbits/SpecularButton';
import Reveal from '@/components/ui/Reveal';

const ROLES: { value: Role; label: string }[] = [
  { value: 'tourist', label: 'Tourist' },
  { value: 'agency', label: 'Travel Agency' },
  { value: 'homestay', label: 'Homestay Owner' },
  { value: 'guide', label: 'Tour Guide / Cultural Business' },
  { value: 'admin', label: 'Admin' }
];

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>('tourist');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [location, setLocation] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessAddress, setBusinessAddress] = useState('');
  const [serviceType, setServiceType] = useState<BusinessType>('agency');
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const isProvider = role === 'agency' || role === 'homestay' || role === 'guide';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !password || !location.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (isProvider && (!businessName.trim() || !businessAddress.trim())) {
      setError('Please provide your business name and address.');
      return;
    }

    setSubmitting(true);
    setError('');
    setInfo('');
    try {
      const result = await signUpUser({
        email: email.trim(),
        password,
        name: name.trim(),
        phone: phone.trim(),
        location: location.trim(),
        role,
        ...(isProvider
          ? {
              businessName: businessName.trim(),
              businessAddress: businessAddress.trim(),
              serviceType
            }
          : {})
      });

      if (result.needsEmailConfirmation) {
        setInfo('Account created! Please check your email to confirm your address, then sign in.');
        return;
      }

      if (role === 'admin') router.push('/admin');
      else if (isProvider) router.push('/dashboard');
      else router.push('/listings');
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative isolate flex min-h-[86vh] items-center justify-center overflow-hidden px-4 py-14">
      <Reveal className="relative z-10 w-full max-w-xl">
        <div className="glass-surface w-full rounded-3xl p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb627]">Join Udupi Explorer</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Create an account</h1>
          <p className="mt-1 text-sm text-[#a1aab8]">
            Choose your role below. Local providers can list their business and receive enquiries across devices.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && <p className="rounded-lg bg-red-500/15 px-3 py-2 text-xs text-red-300">{error}</p>}
            {info && <p className="rounded-lg bg-emerald-500/15 px-3 py-2 text-xs text-emerald-200">{info}</p>}

            <div>
              <span className="block text-xs font-medium text-[#a1aab8]">Select your role</span>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {ROLES.map(r => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition-colors ${
                      role === r.value
                        ? 'border-[#ffb627] bg-[#ffb627]/15 text-[#ffb627]'
                        : 'border-white/10 bg-[#07090d] text-[#cbd5e1] hover:border-white/25'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-medium text-[#a1aab8]">
                  Full name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reg-phone" className="block text-xs font-medium text-[#a1aab8]">
                  Phone number
                </label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+91 ..."
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="reg-email" className="block text-xs font-medium text-[#a1aab8]">
                  Email
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reg-password" className="block text-xs font-medium text-[#a1aab8]">
                  Password (min 6 chars)
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-location" className="block text-xs font-medium text-[#a1aab8]">
                City / Town
              </label>
              <input
                id="reg-location"
                type="text"
                required
                value={location}
                onChange={e => setLocation(e.target.value)}
                placeholder="Udupi, Manipal, Malpe..."
                className="mt-1 w-full rounded-xl border border-white/10 bg-[#07090d] px-3.5 py-2.5 text-sm text-white focus:border-[#ffb627] focus:outline-none"
              />
            </div>

            {isProvider && (
              <div className="space-y-3 rounded-2xl border border-[#ffb627]/25 bg-[#07090d]/80 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#ffb627]">
                  Business Details (creates your listing)
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="reg-biz" className="block text-xs font-medium text-[#a1aab8]">
                      Business name
                    </label>
                    <input
                      id="reg-biz"
                      type="text"
                      required
                      value={businessName}
                      onChange={e => setBusinessName(e.target.value)}
                      placeholder="Your business name"
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#0d1118] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="reg-stype" className="block text-xs font-medium text-[#a1aab8]">
                      Service type
                    </label>
                    <select
                      id="reg-stype"
                      value={serviceType}
                      onChange={e => setServiceType(e.target.value as BusinessType)}
                      className="mt-1 w-full rounded-xl border border-white/10 bg-[#0d1118] px-3 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                    >
                      <option value="agency">Travel Agency</option>
                      <option value="homestay">Homestay</option>
                      <option value="guide">Local Guide</option>
                      <option value="cultural">Cultural Business</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="reg-addr" className="block text-xs font-medium text-[#a1aab8]">
                    Business address
                  </label>
                  <input
                    id="reg-addr"
                    type="text"
                    required
                    value={businessAddress}
                    onChange={e => setBusinessAddress(e.target.value)}
                    placeholder="Street, area, Udupi..."
                    className="mt-1 w-full rounded-xl border border-white/10 bg-[#0d1118] px-3.5 py-2 text-sm text-white focus:border-[#ffb627] focus:outline-none"
                  />
                </div>
              </div>
            )}

            <SpecularButton
              type="submit"
              size="md"
              disabled={submitting}
              lineColor="#ffb627"
              tint="#ffb627"
              tintOpacity={0.14}
              className="specular-fallback w-full"
            >
              {submitting ? 'Creating account...' : 'Create Account'}
            </SpecularButton>
          </form>

          <p className="mt-6 text-center text-xs text-[#a1aab8]">
            Already registered?{' '}
            <Link href="/login" className="font-medium text-[#ffb627] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </Reveal>
    </div>
  );
}
