import { CheckoutClient } from "@/components/CheckoutClient";
import { getCurrentUser } from "@/lib/auth";

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  return <section className="mx-auto max-w-3xl"><CheckoutClient user={user ? { name: user.name, email: user.email } : null} /></section>;
}
