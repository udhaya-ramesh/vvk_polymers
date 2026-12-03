import { useState, type FormEvent } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Input, Textarea } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { COMPANY_INFO } from '@/services/companyData';
import type { EnquiryFormData } from '@/types';

interface EnquiryFormProps {
  defaultRequirement?: string;
}

export function EnquiryForm({ defaultRequirement = '' }: EnquiryFormProps) {
  const [form, setForm] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    email: '',
    requirement: defaultRequirement,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [savedEnquiries, setSavedEnquiries] = useLocalStorage<Array<EnquiryFormData & { createdAt: string }>>(
    'apoorva_enquiries',
    []
  );

  const validate = () => {
    const next: Partial<Record<keyof EnquiryFormData, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name or organization.';
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit contact number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.requirement.trim()) {
      next.requirement = 'Please specify a tank capacity or product requirement.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSavedEnquiries([...savedEnquiries, { ...form, createdAt: new Date().toISOString() }]);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[var(--radius-lg)] bg-emerald-50 border border-emerald-200 p-8 text-center space-y-4">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="font-display text-2xl font-bold text-slate-900">
          Enquiry Received — Thank You, {form.name}!
        </h3>
        <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto">
          Your requirement for <strong>{form.requirement}</strong> has been logged. Our {COMPANY_INFO.manufacturer} sales desk will reach out shortly on <strong>{form.phone}</strong>.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <a
            href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
              `Tank Enquiry: ${form.requirement}`
            )}&body=${encodeURIComponent(
              `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nRequirement: ${form.requirement}\nMessage: ${form.message}`
            )}`}
            className="inline-flex items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--color-navy-deep)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 transition-colors"
          >
            Open in Email App
          </a>
          <Button
            variant="ghost"
            onClick={() => {
              setSubmitted(false);
              setForm({ name: '', phone: '', email: '', requirement: '', message: '' });
            }}
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          label="Name"
          placeholder="Your full name or company"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          error={errors.name}
          required
        />
        <Input
          label="Phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          error={errors.phone}
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          error={errors.email}
        />
        <Input
          label="Product / Requirement"
          placeholder="e.g., 1000L 5-Layer Tank, Dealership, Custom OEM"
          value={form.requirement}
          onChange={(e) => setForm({ ...form, requirement: e.target.value })}
          error={errors.requirement}
          required
        />
      </div>

      <Textarea
        label="Message"
        placeholder="Tell us about quantity, delivery location, capacity, or custom moulding specs..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        <span>SEND ENQUIRY</span>
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
