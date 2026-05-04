import { redirect } from "next/navigation";

type Props = {
  searchParams: Promise<{ tab?: string }>;
};

export default async function LegacyProfileRedirect({ searchParams }: Props) {
  const sp = await searchParams;
  const tab = sp.tab ?? "info";
  redirect(`/worker/profile?tab=${encodeURIComponent(tab)}`);
}
