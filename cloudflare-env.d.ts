declare namespace Cloudflare {
 interface Env {
  DB?: D1Database;
  BUCKET?: R2Bucket;
  CHAT_SIGNING_SECRET?: string;
  CHAT_PASSWORD?: string;
 }
}
