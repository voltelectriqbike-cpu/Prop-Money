import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug, products } from "@/lib/products";
import { paymentMethods } from "@/lib/payments";
import { addInboxMessage } from "@/lib/inbox-store";
import { escapeHtml, sendZohoFormNotification } from "@/lib/zoho-mail";
import { siteConfig } from "@/src/config/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;

    const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "Sydney";
    const postcode = typeof body.postcode === "string" ? body.postcode.trim() : "";
    const deliverySpeed = body.deliverySpeed === "standard" ? "standard" : "sameday";
    const selectedMethodId =
      typeof body.selectedMethodId === "string" ? body.selectedMethodId.trim() : "payid";
    const productSlug =
      typeof body.productSlug === "string" ? body.productSlug.trim() : "";
    const stackLabelInput =
      typeof body.stackLabel === "string" ? body.stackLabel.trim() : "";
    const requestedPrice =
      typeof body.requestedUnitPrice === "number" ? body.requestedUnitPrice : NaN;
    const rawQty = typeof body.quantity === "number" ? body.quantity : Number(body.quantity);
    const quantity = Number.isFinite(rawQty) ? Math.min(100, Math.max(1, Math.floor(rawQty))) : 1;
    const customerNotes =
      typeof body.customerNotes === "string" ? body.customerNotes.trim().slice(0, 1500) : "";

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter a valid recipient full name." },
        { status: 400 }
      );
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address to receive payment details." },
        { status: 400 }
      );
    }
    if (!phone || phone.length < 8) {
      return NextResponse.json(
        { error: "Please enter a valid contact phone number." },
        { status: 400 }
      );
    }
    if (!address || address.length < 4 || !postcode || postcode.length < 3) {
      return NextResponse.json(
        { error: "Please enter a complete street address and postcode." },
        { status: 400 }
      );
    }

    const product = getProductBySlug(productSlug) || products[0];
    const selectedMethod =
      paymentMethods.find((m) => m.id === selectedMethodId) || paymentMethods[0];

    // Authoritative server-side price lookup from product catalog & variations
    const matchedVariation = product.priceVariations?.find(
      (v) =>
        (stackLabelInput && v.label === stackLabelInput) ||
        (!Number.isNaN(requestedPrice) && v.price === requestedPrice)
    );
    const unitPrice = matchedVariation ? matchedVariation.price : product.price;
    const stackLabel =
      matchedVariation?.label ||
      stackLabelInput ||
      `${product.faceValueDisplay} Standard Stack`;

    const deliveryFee = deliverySpeed === "sameday" ? 25 : 15;
    const subtotal = unitPrice * quantity;
    const totalPrice = subtotal + deliveryFee;

    const orderReference = `PMA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const deliveryLabel =
      deliverySpeed === "sameday"
        ? "Same-Day VIP Courier ($25 AUD)"
        : "Priority Air Express ($15 AUD)";

    const subject = `[New Order ${orderReference}] ${product.name} — $${totalPrice} AUD (${selectedMethod.name})`;

    const textBody = [
      `NEW ORDER SUBMISSION — PROP MONEY AUSTRALIA`,
      `Order Reference: ${orderReference}`,
      `Date: ${new Date().toISOString()}`,
      ``,
      `CUSTOMER DETAILS`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Delivery Address: ${address}, ${city} ${postcode}`,
      `Courier Speed: ${deliveryLabel}`,
      ``,
      `ORDER SUMMARY`,
      `Product: ${product.name} (${product.categoryName})`,
      `Package / Variation: ${stackLabel}`,
      `Quantity: ${quantity} stack(s)`,
      `Unit Price: $${unitPrice} AUD`,
      `Delivery Fee: $${deliveryFee} AUD`,
      `Total Due: $${totalPrice} AUD`,
      `Payment Method Requested: ${selectedMethod.name}`,
      customerNotes ? `Customer Notes: ${customerNotes}` : `Customer Notes: None`,
      ``,
      `ACTION: Reply with ${selectedMethod.name} account details for ${orderReference}.`,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px;">
        <h2 style="color: #059669; margin-bottom: 4px;">New Order: ${escapeHtml(orderReference)}</h2>
        <p style="color: #475569; font-size: 13px; margin-top: 0;">Submitted via Checkout Form on Prop Money Australia</p>
        <hr style="border: 1px solid #e2e8f0;" />
        <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin: 12px 0;">
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Customer:</strong></td><td>${escapeHtml(fullName)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Email:</strong></td><td>${escapeHtml(email)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Phone:</strong></td><td>${escapeHtml(phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Address:</strong></td><td>${escapeHtml(address)}, ${escapeHtml(city)} ${escapeHtml(postcode)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Product:</strong></td><td>${escapeHtml(product.name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Variation:</strong></td><td>${escapeHtml(stackLabel)} × ${quantity}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Courier:</strong></td><td>${escapeHtml(deliveryLabel)}</td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Payment Method:</strong></td><td><strong>${escapeHtml(selectedMethod.name)}</strong></td></tr>
          <tr><td style="padding: 6px 0; color: #64748b;"><strong>Total Due:</strong></td><td><strong style="color: #059669;">$${totalPrice} AUD</strong></td></tr>
        </table>
        ${
          customerNotes
            ? `<div style="background: #f8fafc; border-left: 3px solid #10b981; padding: 10px 14px; font-size: 13px;"><strong>Notes:</strong><br/>${escapeHtml(customerNotes)}</div>`
            : ""
        }
      </div>
    `;

    const customerConfirmationSubject = `Order ${orderReference} Received — ${selectedMethod.name} Payment Instructions Pending`;
    const customerConfirmationText = [
      `Hi ${fullName},`,
      ``,
      `Thank you for your order with Prop Money Australia (${orderReference}).`,
      ``,
      `Order Summary:`,
      `- Product: ${product.name} (${stackLabel})`,
      `- Quantity: ${quantity}`,
      `- Delivery: ${deliveryLabel} to ${address}, ${city} ${postcode}`,
      `- Total Due: $${totalPrice} AUD`,
      `- Selected Payment Method: ${selectedMethod.name}`,
      ``,
      `Our sales desk (${siteConfig.contact.email}) has received your order and will email your verified ${selectedMethod.name} transfer instructions referencing ${orderReference} shortly.`,
      ``,
      `Regards,`,
      `Prop Money Australia Sales Team`,
      `${siteConfig.contact.email} | WhatsApp: ${siteConfig.contact.whatsapp}`,
    ].join("\n");

    const zohoDelivery = await sendZohoFormNotification({
      referenceId: orderReference,
      subject,
      replyToName: fullName,
      replyToEmail: email,
      textBody,
      htmlBody,
      customerConfirmationSubject,
      customerConfirmationText,
    });

    addInboxMessage({
      referenceId: orderReference,
      type: "checkout_order",
      direction: "inbound",
      fromName: fullName,
      fromEmail: email,
      toEmail: siteConfig.contact.email,
      subject,
      preview: `${product.name} × ${quantity} • $${totalPrice} AUD via ${selectedMethod.name}`,
      bodyText: textBody,
      status: "unread",
      zohoDelivery,
      metadata: {
        orderReference,
        product: product.name,
        stack: stackLabel,
        quantity,
        totalPrice: `$${totalPrice} AUD`,
        paymentMethod: selectedMethod.name,
        phone,
        city: `${city} ${postcode}`,
        deliverySpeed: deliveryLabel,
      },
    });

    return NextResponse.json({
      ok: true,
      orderReference,
      totalPrice,
      zohoSent: zohoDelivery.sent,
    });
  } catch (err) {
    console.error("Order submission error:", err);
    return NextResponse.json(
      { error: "Unable to submit order at this time. Please try again." },
      { status: 500 }
    );
  }
}
