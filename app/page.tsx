import HomeClient from "@/app/components/HomeClient";
import Tasks from "./components/Tasks";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <HomeClient />
      <Tasks />
    </div>
  );
}
