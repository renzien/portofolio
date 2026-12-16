import { getPortfolio } from "@/lib/data";
import Portfolio from "@/components/Portfolio";
import "./portfolio.css";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const { settings } = await getPortfolio();
  return { title: `${settings.name} Portofolio`, description: settings.intro };
}
export default async function Home() {
  return <Portfolio data={await getPortfolio()} />;
}
