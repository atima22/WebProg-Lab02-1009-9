import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Lab02: 1009-9" },
    { name: "description", content: "Welcome to React Lab02 1009-9!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
