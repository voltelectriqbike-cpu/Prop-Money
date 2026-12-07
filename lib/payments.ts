export interface PaymentMethodInfo {
  id: "payid" | "bank_transfer" | "crypto" | "gift_card";
  name: string;
  badge: string;
  speed: string;
  fee: string;
  description: string;
  iconName: string;
  instructions: string[];
  details: Record<string, string>;
  supportedCurrencies?: string[];
}

export const paymentMethods: PaymentMethodInfo[] = [
  {
    id: "payid",
    name: "PayID (Instant NPP)",
    badge: "Most Popular in Australia",
    speed: "Instant Clearance",
    fee: "0% Fee",
    description:
      "Instant, fee-free payments from any Australian banking app via the New Payments Platform (NPP / Osko).",
    iconName: "Zap",
    instructions: [
      "Select PayID as your payment method during checkout.",
      "Submit your order with your delivery and contact details.",
      "Check your email inbox immediately for our verified PayID handle and reference code.",
      "Open your banking app, transfer to the provided PayID, and your order clears automatically for dispatch.",
    ],
    details: {
      "Payment Type": "Instant Osko / NPP Transfer",
      "Account Information": "Provided immediately via email after order placement",
      "Reference Required": "Your unique PMA order reference",
      "Clearance Time": "Under 60 seconds after transfer",
      "Fee": "0% (Free)",
    },
  },
  {
    id: "bank_transfer",
    name: "Bank Transfer (EFT / BSB)",
    badge: "Corporate & Art Departments",
    speed: "Same-Day / Overnight",
    fee: "0% Fee",
    description:
      "Direct electronic funds transfer (EFT) to our Australian business bank account with formal tax invoice.",
    iconName: "Building2",
    instructions: [
      "Select Bank Transfer at checkout to generate your formal order.",
      "Our official Commonwealth Bank BSB, Account Number, and Tax Invoice are sent directly to your email.",
      "Complete the transfer via your online banking or company accounts department.",
      "Your order is packed and dispatched immediately upon receipt confirmation.",
    ],
    details: {
      "Bank Account": "Official Australian Business Account",
      "Account Details": "Delivered securely to your email address",
      "Tax Invoice": "Available with GST breakdown",
      "Reference Format": "PMA-[OrderNumber]",
      "Fee": "0% Surcharge",
    },
  },
  {
    id: "crypto",
    name: "Cryptocurrency (BTC / USDT / ETH)",
    badge: "100% Anonymous & Secure",
    speed: "5 - 15 Minutes",
    fee: "0% Surcharge",
    description:
      "Private and automated payments via Bitcoin (BTC), Tether (USDT TRC-20 / ERC-20), or Ethereum (ETH).",
    iconName: "Coins",
    instructions: [
      "Select Cryptocurrency at checkout and choose your preferred coin.",
      "Your unique deposit wallet address and QR code will be delivered instantly to your email.",
      "Send the corresponding crypto transfer from your wallet or exchange.",
      "Automated blockchain confirmation triggers priority packing and tracking generation.",
    ],
    details: {
      "Supported Coins": "USDT (TRC-20 & ERC-20), Bitcoin (BTC), Ethereum (ETH)",
      "Wallet Address": "Generated and sent directly to your email upon order submission",
      "Confirmations Required": "1 On-Chain Confirmation",
      "Privacy": "No banking records or terminology",
      "Fee": "0% Payment Fee",
    },
    supportedCurrencies: ["USDT (TRC20)", "USDT (ERC20)", "Bitcoin (BTC)", "Ethereum (ETH)"],
  },
  {
    id: "gift_card",
    name: "Gift Card Payment",
    badge: "Discreet & Convenient",
    speed: "Fast Verification (10 - 20 mins)",
    fee: "No Bank Details Required",
    description:
      "Pay conveniently using major digital or physical retail gift cards (Apple, Steam, Google Play, Vanilla Visa).",
    iconName: "Gift",
    instructions: [
      "Select Gift Card Payment at checkout.",
      "Detailed instructions and our secure verification submission portal link are sent directly to your email.",
      "Submit your gift card code and activation receipt through the link provided.",
      "Our dispatch team verifies the claim code in minutes and releases your tracking number.",
    ],
    details: {
      "Accepted Cards": "Apple Gift Card, Steam, Google Play, Vanilla Visa Prepaid",
      "Instructions": "Full redemption guide sent to your email",
      "Verification Time": "10 to 15 minutes during business hours",
      "Proof of Purchase": "Keep retail activation receipt handy",
    },
    supportedCurrencies: ["Apple Gift Card (AUD)", "Steam Wallet (AUD/USD)", "Google Play (AUD)", "Vanilla Prepaid Visa"],
  },
];
