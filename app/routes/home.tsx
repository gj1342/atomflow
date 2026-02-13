import type { Route } from "./+types/home";
import { HomeHero } from "../components/organisms/HomeHero";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <HomeHero />;
}
