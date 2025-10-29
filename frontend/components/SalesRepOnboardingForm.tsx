'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

/**
 * Sales Rep Onboarding Form
 * 
 * Architecture Decision: We use react-hook-form + zod for form validation.
 * This approach gives us:
 * 1. Type-safe form state (TypeScript)
 * 2. Automatic validation with clear error messages
 * 3. Better performance (uncontrolled inputs, minimal re-renders)
 */

const onboardingSchema = z.object({
  // General Information
  fullLegalName: z.string().min(2, 'Name must be at least 2 characters'),
  nationalId: z.string().min(5, 'Please enter a valid ID number'),
  countryOfResidence: z.string().min(2, 'Please enter your country'),
  phoneNumber: z.string().regex(/^\+?[\d\s-()]+$/, 'Invalid phone number'),
  emailAddress: z.string().email('Invalid email address'),
  mailingAddress: z.string().min(10, 'Please provide a complete address'),
  paypalEmail: z.string().email('Invalid PayPal email'),

  // Professional Information
  languagesSpoken: z.string().min(1, 'Please list at least one language'),
  professionalBackground: z.string().min(20, 'Please provide more details'),
  availability: z.string().min(5, 'Please specify your availability'),
  hasTransportation: z.enum(['yes', 'no', 'sometimes'], {
    required_error: 'Please select an option',
  }),
  expectedClientsPerWeek: z.string().min(1, 'Please provide an estimate'),
  comfortLevelOnCamera: z.string().regex(/^[1-9]|10$/, 'Please select 1-10'),
  communicationStyle: z.string().min(20, 'Please describe your approach'),

  // Specific Information
  desiredCommission: z.string().optional(),
  expectedClientsPerMonth: z.string().min(1, 'Please provide an estimate'),
  localBusinessConnections: z.string().optional(),
  digitalToolsExperience: z.string().min(10, 'Please describe your experience'),
  workStyleAndStrengths: z.string().optional(),

  // Profile & Intro
  bio: z.string().min(50, 'Please write a bio of at least 50 characters'),
});

type OnboardingFormData = z.infer<typeof onboardingSchema>;

export function SalesRepOnboardingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OnboardingFormData>({
    resolver: zodResolver(onboardingSchema),
  });

  const onSubmit = async (data: OnboardingFormData) => {
    // In production, you'd send this to your backend API
    console.log('Form data:', data);
    console.log('Photo file:', photoFile);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setSubmitted(true);
    
    // You would typically:
    // 1. Upload photo to IPFS or cloud storage
    // 2. Store form data in database (Airtable, Notion, Firebase)
    // 3. Send confirmation email
  };

  if (submitted) {
    return (
      <div className="card max-w-2xl mx-auto text-center py-12">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold mb-2">Application Submitted!</h2>
        <p className="text-slate-600">
          Thank you for your interest in joining MindfulRelief. We'll review your 
          application and get back to you within 3-5 business days.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="card mb-8">
        <h1 className="text-3xl font-bold mb-2">🧾 Mindful Tech Sales Rep Onboarding</h1>
        <p className="text-slate-600">Please complete all fields accurately.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* General Information */}
        <section className="card">
          <h2 className="text-2xl font-bold mb-6 text-palm-green">🟢 GENERAL INFORMATION</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Legal Name *
              </label>
              <input
                {...register('fullLegalName')}
                className="input-field"
                placeholder="John Doe"
              />
              {errors.fullLegalName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullLegalName.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                National ID / Passport # *
              </label>
              <input
                {...register('nationalId')}
                className="input-field"
                placeholder="123-456-789"
              />
              {errors.nationalId && (
                <p className="text-red-500 text-sm mt-1">{errors.nationalId.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Country of Residence *
              </label>
              <input
                {...register('countryOfResidence')}
                className="input-field"
                placeholder="Jamaica"
              />
              {errors.countryOfResidence && (
                <p className="text-red-500 text-sm mt-1">{errors.countryOfResidence.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Phone Number (WhatsApp preferred) *
              </label>
              <input
                {...register('phoneNumber')}
                type="tel"
                className="input-field"
                placeholder="+1 (555) 123-4567"
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.phoneNumber.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Email Address *
              </label>
              <input
                {...register('emailAddress')}
                type="email"
                className="input-field"
                placeholder="john@example.com"
              />
              {errors.emailAddress && (
                <p className="text-red-500 text-sm mt-1">{errors.emailAddress.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                PayPal Email (for payments) *
              </label>
              <input
                {...register('paypalEmail')}
                type="email"
                className="input-field"
                placeholder="payments@example.com"
              />
              {errors.paypalEmail && (
                <p className="text-red-500 text-sm mt-1">{errors.paypalEmail.message}</p>
              )}
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium mb-2">
              Mailing Address *
            </label>
            <textarea
              {...register('mailingAddress')}
              rows={2}
              className="input-field"
              placeholder="123 Main Street, Kingston, Jamaica"
            />
            {errors.mailingAddress && (
              <p className="text-red-500 text-sm mt-1">{errors.mailingAddress.message}</p>
            )}
          </div>
        </section>

        {/* Professional Information */}
        <section className="card">
          <h2 className="text-2xl font-bold mb-6 text-pacific-blue">🧠 PROFESSIONAL INFORMATION</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Languages Spoken *
              </label>
              <input
                {...register('languagesSpoken')}
                className="input-field"
                placeholder="English, Spanish, French"
              />
              {errors.languagesSpoken && (
                <p className="text-red-500 text-sm mt-1">{errors.languagesSpoken.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Professional / Educational Background *
              </label>
              <textarea
                {...register('professionalBackground')}
                rows={4}
                className="input-field"
                placeholder="Describe your education and work experience..."
              />
              {errors.professionalBackground && (
                <p className="text-red-500 text-sm mt-1">{errors.professionalBackground.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Availability (days & hours per week) *
              </label>
              <input
                {...register('availability')}
                className="input-field"
                placeholder="Monday-Friday, 9am-5pm EST"
              />
              {errors.availability && (
                <p className="text-red-500 text-sm mt-1">{errors.availability.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2 mb-3">
                Do you have reliable transportation or the ability to meet clients in person? *
              </label>
              <div className="flex gap-6">
                {['yes', 'no', 'sometimes'].map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      {...register('hasTransportation')}
                      type="radio"
                      value={option}
                      className="w-4 h-4 text-palm-green"
                    />
                    <span className="text-sm capitalize">{option}</span>
                  </label>
                ))}
              </div>
              {errors.hasTransportation && (
                <p className="text-red-500 text-sm mt-1">{errors.hasTransportation.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Expected number of clients or leads you can reach per week *
              </label>
              <input
                {...register('expectedClientsPerWeek')}
                type="number"
                min="0"
                className="input-field"
                placeholder="10"
              />
              {errors.expectedClientsPerWeek && (
                <p className="text-red-500 text-sm mt-1">{errors.expectedClientsPerWeek.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Comfort level speaking to clients on camera (1–10) *
              </label>
              <select
                {...register('comfortLevelOnCamera')}
                className="input-field"
              >
                <option value="">Select...</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <option key={num} value={num.toString()}>
                    {num}
                  </option>
                ))}
              </select>
              {errors.comfortLevelOnCamera && (
                <p className="text-red-500 text-sm mt-1">{errors.comfortLevelOnCamera.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Describe your communication style or sales approach *
              </label>
              <textarea
                {...register('communicationStyle')}
                rows={4}
                className="input-field"
                placeholder="How do you approach sales? What's your style?"
              />
              {errors.communicationStyle && (
                <p className="text-red-500 text-sm mt-1">{errors.communicationStyle.message}</p>
              )}
            </div>
          </div>
        </section>

        {/* Specific Information */}
        <section className="card">
          <h2 className="text-2xl font-bold mb-6 text-coral">🎯 SPECIFIC INFORMATION</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Desired commission percentage or target earnings per sale
              </label>
              <input
                {...register('desiredCommission')}
                className="input-field"
                placeholder="15% or $500 per sale"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Expected number of clients per month *
              </label>
              <input
                {...register('expectedClientsPerMonth')}
                type="number"
                min="0"
                className="input-field"
                placeholder="20"
              />
              {errors.expectedClientsPerMonth && (
                <p className="text-red-500 text-sm mt-1">{errors.expectedClientsPerMonth.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Local business connections (restaurants, hotels, lawyers, etc.)
              </label>
              <textarea
                {...register('localBusinessConnections')}
                rows={3}
                className="input-field"
                placeholder="List any relevant business connections..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Experience with digital tools (CRM, Notion, Google Suite, etc.) *
              </label>
              <textarea
                {...register('digitalToolsExperience')}
                rows={3}
                className="input-field"
                placeholder="Describe your experience with digital tools..."
              />
              {errors.digitalToolsExperience && (
                <p className="text-red-500 text-sm mt-1">{errors.digitalToolsExperience.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Anything else we should know about your work style or strengths
              </label>
              <textarea
                {...register('workStyleAndStrengths')}
                rows={3}
                className="input-field"
                placeholder="Tell us more about yourself..."
              />
            </div>
          </div>
        </section>

        {/* Profile & Intro */}
        <section className="card">
          <h2 className="text-2xl font-bold mb-6">📸 PROFILE & INTRO</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Upload a professional photo or selfie (for internal team profile)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Short Bio (3–5 sentences about who you are and what motivates you) *
              </label>
              <textarea
                {...register('bio')}
                rows={5}
                className="input-field"
                placeholder="Write a brief bio about yourself..."
              />
              {errors.bio && (
                <p className="text-red-500 text-sm mt-1">{errors.bio.message}</p>
              )}
            </div>
          </div>
        </section>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary px-8 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
}

