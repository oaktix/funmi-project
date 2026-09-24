'use server';

import { createAdminClient } from '@/lib/supabase';
import { RSVPFormData, ApiResponse } from '@/types/guest';

export async function submitRsvpAction(formData: RSVPFormData): Promise<ApiResponse> {
  const fullName = formData.fullName?.trim();
  const email = formData.email?.trim().toLowerCase();
  const phone = formData.phone?.trim();

  // 1. Strict Server-Side Validation
  if (!fullName || fullName.length < 2) {
    return { success: false, error: 'Please enter your full name.' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    return { success: false, error: 'Please provide a valid email address.' };
  }

  if (!phone || phone.length < 7) {
    return { success: false, error: 'Please enter a valid phone number.' };
  }

  try {
    const supabase = createAdminClient();

    // 2. Duplicate Check by Email
    const { data: existingGuest, error: checkError } = await supabase
      .from('guests')
      .select('id, full_name, status')
      .ilike('email', email)
      .maybeSingle();

    if (checkError) {
      console.error('Database check error:', checkError);
      return {
        success: false,
        error: 'Unable to process RSVP at this time. Please try again later.',
      };
    }

    if (existingGuest) {
      if (existingGuest.status === 'approved') {
        return {
          success: false,
          error:
            'An RSVP for this email address has already been submitted and approved. Please check your inbox for your digital ticket.',
        };
      }
      return {
        success: false,
        error:
          'An RSVP with this email address has already been received and is awaiting approval.',
      };
    }

    // 3. Create Guest Record: status = 'pending', source = 'rsvp', no ticket or QR generated yet
    const { error: insertError } = await supabase.from('guests').insert({
      full_name: fullName,
      email: email,
      phone: phone,
      status: 'pending',
      source: 'rsvp',
    });

    if (insertError) {
      console.error('Insert RSVP error:', insertError);
      return {
        success: false,
        error: 'We were unable to save your RSVP. Please try again shortly.',
      };
    }

    return {
      success: true,
      message:
        'Your RSVP has been received and is currently awaiting approval. You will receive your ticket and event details by email once your invitation is approved.',
    };
  } catch (err) {
    console.error('Server exception in submitRsvpAction:', err);
    return {
      success: false,
      error: 'An unexpected system error occurred. Please try again.',
    };
  }
}
