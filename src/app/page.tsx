import SocialFeed from "@/components/social-feed";
import { getFeed, getSuggested } from "@/lib/db";

export const metadata = { title: "muse — find the good stuff", description: "A quiet place for the things worth noticing." };

export default function Home() {
  const posts = getFeed();
  const creators = getSuggested();
  return <SocialFeed posts={posts as never[]} creators={creators as never[]} />;
}
