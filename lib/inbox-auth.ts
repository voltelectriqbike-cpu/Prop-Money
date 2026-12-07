import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const DATA_DIR = path.resolve(process.cwd(), ".pma-data");
const AUTH_FILE = path.resolve(DATA_DIR, "admin-auth.json");

interface StoredAuth {
  salt: string;
  hash: string;
  createdAt: string;
}

type GlobalWithSecret = typeof globalThis & {
  __pmaSessionSecret?: Buffer;
};

function getSessionSecret(): Buffer {
  const envSecret = process.env.INBOX_SESSION_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return Buffer.from(envSecret, "utf8");
  }
  const g = globalThis as GlobalWithSecret;
  if (!g.__pmaSessionSecret) {
    g.__pmaSessionSecret = crypto.randomBytes(32);
  }
  return g.__pmaSessionSecret;
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function readStoredAuth(): StoredAuth | null {
  try {
    if (!fs.existsSync(AUTH_FILE)) return null;
    const parsed = JSON.parse(fs.readFileSync(AUTH_FILE, "utf8")) as StoredAuth;
    if (parsed?.salt && parsed?.hash) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function getAuthSetupStatus(): {
  configuredViaEnv: boolean;
  claimed: boolean;
} {
  const envPass = process.env.INBOX_ADMIN_PASSCODE?.trim();
  const stored = readStoredAuth();
  return {
    configuredViaEnv: Boolean(envPass && envPass.length > 0),
    claimed: Boolean(stored),
  };
}

export function claimInitialPasscode(passcode: string): {
  ok: boolean;
  error?: string;
} {
  const status = getAuthSetupStatus();
  if (status.configuredViaEnv) {
    return {
      ok: false,
      error: "Admin passcode is configured via environment variables.",
    };
  }
  if (status.claimed) {
    return {
      ok: false,
      error: "Admin access has already been claimed. Please sign in.",
    };
  }
  if (!passcode || passcode.trim().length < 6) {
    return {
      ok: false,
      error: "Passcode must be at least 6 characters long.",
    };
  }

  ensureDataDir();
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(passcode, salt, 64).toString("hex");
  const payload: StoredAuth = {
    salt,
    hash,
    createdAt: new Date().toISOString(),
  };

  try {
    // Exclusive create flag 'wx' ensures atomic first-claim lock
    fs.writeFileSync(AUTH_FILE, JSON.stringify(payload, null, 2), {
      encoding: "utf8",
      mode: 0o600,
      flag: "wx",
    });
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Admin access has already been claimed.",
    };
  }
}

export function verifyPasscode(passcode: string): boolean {
  if (!passcode) return false;
  const envPass = process.env.INBOX_ADMIN_PASSCODE?.trim();
  if (envPass && envPass.length > 0) {
    const a = crypto.createHash("sha256").update(passcode).digest();
    const b = crypto.createHash("sha256").update(envPass).digest();
    return crypto.timingSafeEqual(a, b);
  }

  const stored = readStoredAuth();
  if (!stored) return false;

  const derived = crypto.scryptSync(passcode, stored.salt, 64);
  const expected = Buffer.from(stored.hash, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function issueSessionToken(): { token: string; expiresAt: number } {
  const now = Math.floor(Date.now() / 1000);
  const expiresAt = now + 60 * 60 * 24; // 24 hours
  const payload = Buffer.from(
    JSON.stringify({ sub: "sales-inbox", iat: now, exp: expiresAt })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return { token: `${payload}.${sig}`, expiresAt };
}

export function verifySessionToken(token: string | null | undefined): boolean {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  const a = Buffer.from(providedSig, "utf8");
  const b = Buffer.from(expectedSig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return false;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { exp?: number; sub?: string };
    const now = Math.floor(Date.now() / 1000);
    return (
      decoded.sub === "sales-inbox" &&
      typeof decoded.exp === "number" &&
      decoded.exp > now
    );
  } catch {
    return false;
  }
}

export function verifyRequestAuth(request: Request): boolean {
  const authHeader = request.headers.get("authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }
  const token = authHeader.slice(7).trim();
  return verifySessionToken(token);
}
