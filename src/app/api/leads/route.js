import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import { parseInquiry, triage } from '@/lib/inquiry';
import messages from '../../../../messages/en.json';

// Initialize clients (only if env vars are available)
const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function POST(request) {
  try {
    const body = await request.json();
    const inquiry = parseInquiry(body);
    if (!inquiry) {
      return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
    }

    const pageUrl = webUrl(body.pageUrl);
    const now = new Date().toISOString();
    const leadData = {
      id: crypto.randomUUID(),
      form_type: 'project_inquiry',
      interest: inquiry.interest,
      priority: triage(inquiry),
      name: inquiry.name,
      company: inquiry.company,
      email: inquiry.email,
      whatsapp: inquiry.whatsapp,
      message: inquiry.goal,
      timeline: inquiry.timeline,
      preferred_contact: inquiry.contactByPhone ? 'phone' : 'email',
      phone_consent: inquiry.phoneConsent,
      marketing_opt_in: inquiry.marketingOptIn,
      page_url: pageUrl,
      referrer: webUrl(body.referrer),
      status: 'new',
      submitted_at: now,
      created_at: now,
    };

    const results = {
      supabase: false,
      email: false,
      slack: false,
    };

    // 1. Store in Supabase
    try {
      if (supabase) {
        const { error: supabaseError } = await supabase
          .from('leads')
          .insert([leadData]);

        if (supabaseError) {
          console.error('Supabase error:', supabaseError);
        } else {
          results.supabase = true;
          console.log('✅ Lead stored in Supabase');
        }
      }
    } catch (dbError) {
      console.error('Database error:', dbError);
    }

    // 2. Send email notification
    try {
      if (resend && process.env.FROM_EMAIL) {
        // Resend returns failures instead of throwing them
        const { error: sendError } = await resend.emails.send({
          from: process.env.FROM_EMAIL,
          to: process.env.NOTIFICATION_EMAIL?.split(',') || ['hiromi170117@gmail.com'],
          replyTo: leadData.email,
          subject: `[${leadData.priority}] ${interestName(leadData)}: ${leadData.company}`,
          html: emailHtml(leadData),
        });
        if (sendError) {
          console.error('Email error:', sendError);
        } else {
          results.email = true;
          console.log('✅ Email notification sent');
        }
      }
    } catch (emailError) {
      console.error('Email error:', emailError);
    }

    // 3. Send Slack notification
    try {
      if (process.env.SLACK_WEBHOOK_URL) {
        const slackResponse = await fetch(process.env.SLACK_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: slackText(leadData) }),
        });

        if (slackResponse.ok) {
          results.slack = true;
          console.log('✅ Slack notification sent');
        } else {
          console.error('Slack error:', slackResponse.status);
        }
      }
    } catch (slackError) {
      console.error('Slack error:', slackError);
    }

    console.log('📩 New Lead Submitted:', { id: leadData.id, integrations: results });

    // Nobody received the lead: let the form show its error instead of a false thank-you
    if (!results.supabase && !results.email && !results.slack) {
      return NextResponse.json({ error: 'Lead could not be delivered' }, { status: 502 });
    }

    return NextResponse.json(
      { 
        success: true, 
        message: 'Lead submitted successfully',
        leadId: leadData.id,
        integrations: results,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Error processing lead submission:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

const webUrl = (value) =>
  typeof value === 'string' && /^https?:\/\//.test(value) ? value.slice(0, 500) : '';

const interestName = (lead) => messages.offerings[lead.interest].name;

const leadRows = (lead) => [
  ['Priority', lead.priority],
  ['Interested in', interestName(lead)],
  ['Goal', lead.message],
  ['Start', messages.inquiry.timelines[lead.timeline]],
  ['Name', lead.name],
  ['Company', lead.company],
  ['Email', lead.email],
  ['Phone / WhatsApp', lead.whatsapp || '-'],
  ['Contact by', lead.preferred_contact === 'phone' ? 'Phone / WhatsApp (consent given for this request)' : 'Email'],
  ['Marketing emails', lead.marketing_opt_in ? 'Yes' : 'No'],
  ['Page', lead.page_url || '-'],
  ['Came from', lead.referrer || 'Direct'],
];

// Form text is untrusted: it goes into an HTML email and into Slack markup
const escapeHtml = (value) =>
  value.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const emailHtml = (lead) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; color: #1e293b;">
    <h1 style="font-size: 20px; border-bottom: 3px solid #ff6b2b; padding-bottom: 12px;">New project inquiry</h1>
    <table cellpadding="0" cellspacing="0" style="width: 100%; font-size: 14px; line-height: 1.6;">
      ${leadRows(lead).map(([label, value]) => `
        <tr>
          <td style="padding: 8px 16px 8px 0; color: #64748b; vertical-align: top; white-space: nowrap;">${label}</td>
          <td style="padding: 8px 0; white-space: pre-line;">${escapeHtml(value)}</td>
        </tr>`).join('')}
    </table>
    <p style="font-size: 12px; color: #64748b;">Lead ID: ${lead.id}</p>
  </div>`;

const slackText = (lead) =>
  ['*New project inquiry*', ...leadRows(lead).map(([label, value]) => `*${label}:* ${escapeHtml(value)}`), `Lead ID: ${lead.id}`].join('\n');
