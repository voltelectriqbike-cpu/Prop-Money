"use server";

import { siteConfig } from "@/src/config/site";
import { addInboxMessage } from "@/lib/inbox-store";
import { escapeHtml, sendZohoFormNotification } from "@/lib/zoho-mail";

export interface ContactState {
  success?: boolean;
  message?: string;
  errors?: Record<string, string>;
  referenceId?: string;
  zohoSent?: boolean;
}

export async function submitQuoteInquiry(
  prevState: ContactState | null,
  formData: FormData
): Promise<ContactState> {
  const name = (formData.get("name") as string)?.trim() || "";
  const email = (formData.get("email") as string)?.trim() || "";
  const phone = (formData.get("phone") as string)?.trim() || "";
  const productionType = (formData.get("productionType") as string)?.trim() || "Film / TV Drama";
  const denomination = (formData.get("denomination") as string)?.trim() || "100";
  const shootDate = (formData.get("shootDate") as string)?.trim() || "Flexible";
  const message = (formData.get("message") as string)?.trim() || "";
  const deliveryCity = (formData.get("deliveryCity") as string)?.trim() || "Sydney";

  const errors: Record<string, string> = {};

  if (!name || name.length < 2) {
    errors.name = "Please provide your full name or production contact name.";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.email = "Please enter a valid production or company email address.";
  }

  if (!phone || phone.length < 8) {
    errors.phone = "Please provide an Australian contact number for urgent courier confirmation.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please include a brief description of your scene or stack volume needs.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      errors,
      message: "Please correct the highlighted fields.",
    };
  }

  const referenceId = `PMA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const subject = `[Quote Inquiry ${referenceId}] ${name} — ${deliveryCity} ($${denomination} Notes)`;

  const textBody = [
    `NEW QUOTE INQUIRY — PROP MONEY AUSTRALIA`,
    `Reference ID: ${referenceId}`,
    `Timestamp: ${new Date().toISOString()}`,
    ``,
    `CONTACT DETAILS`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Delivery City: ${deliveryCity}`,
    ``,
    `PRODUCTION DETAILS`,
    `Production Type: ${productionType}`,
    `Primary Denomination: $${denomination}`,
    `Shoot / In-Hand Date: ${shootDate || "Not specified"}`,
    ``,
    `MESSAGE`,
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px;">
      <h2 style="color: #059669; margin-bottom: 4px;">New Quote Inquiry: ${escapeHtml(referenceId)}</h2>
      <p style="color: #475569; font-size: 13px; margin-top: 0;">Submitted via Contact Form on Prop Money Australia</p>
      <hr style="border: 1px solid #e2e8f0;" />
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin: 12px 0;">
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>Name:</strong></td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>Email:</strong></td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>Phone:</strong></td><td>${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>City:</strong></td><td>${escapeHtml(deliveryCity)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>Production Type:</strong></td><td>${escapeHtml(productionType)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>Denomination:</strong></td><td>$${escapeHtml(denomination)}</td></tr>
        <tr><td style="padding: 6px 0; color: #64748b;"><strong>Shoot Date:</strong></td><td>${escapeHtml(shootDate || "Not specified")}</td></tr>
      </table>
      <div style="background: #f8fafc; border-left: 3px solid #10b981; padding: 12px 14px; font-size: 14px;">
        <strong>Message:</strong><br/>
        <p style="white-space: pre-wrap; margin: 6px 0 0;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  const customerConfirmationSubject = `Quote Inquiry Received (${referenceId}) — Prop Money Australia`;
  const customerConfirmationText = [
    `Hi ${name},`,
    ``,
    `Thank you for contacting Prop Money Australia. Your production quote inquiry (${referenceId}) has been received by our sales team at ${siteConfig.contact.email}.`,
    ``,
    `Summary:`,
    `- City: ${deliveryCity}`,
    `- Production Type: ${productionType}`,
    `- Primary Denomination: $${denomination}`,
    `- Shoot Date: ${shootDate || "Not specified"}`,
    ``,
    `Our Sydney dispatch manager will respond shortly. For urgent same-day studio courier requests, message us on WhatsApp at ${siteConfig.contact.whatsapp}.`,
    ``,
    `Regards,`,
    `Prop Money Australia Sales Team`,
    `${siteConfig.contact.email}`,
  ].join("\n");

  const zohoDelivery = await sendZohoFormNotification({
    referenceId,
    subject,
    replyToName: name,
    replyToEmail: email,
    textBody,
    htmlBody,
    customerConfirmationSubject,
    customerConfirmationText,
  });

  addInboxMessage({
    referenceId,
    type: "contact_inquiry",
    direction: "inbound",
    fromName: name,
    fromEmail: email,
    toEmail: siteConfig.contact.email,
    subject,
    preview: message.slice(0, 140),
    bodyText: textBody,
    status: "unread",
    zohoDelivery,
    metadata: {
      referenceId,
      phone,
      city: deliveryCity,
      productionType,
      denomination: `$${denomination}`,
      shootDate: shootDate || "Not specified",
    },
  });

  return {
    success: true,
    referenceId,
    zohoSent: zohoDelivery.sent,
    message: `Thank you! Your inquiry (${referenceId}) has been delivered to ${siteConfig.contact.email}. Our Sydney dispatch team will contact you within 2 business hours.`,
  };
}
