import { Credentials } from "./credentials";
import { Navigation } from "./navigation/navigation";
import { ProfilePhoto } from "./profile-photo";
import { SocialLinks } from "./social-links";
import { ThemeToggle } from "@/components/theme";

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-80 flex-col overflow-y-auto scrollbar-none lg:flex">
      <div className="flex flex-1 flex-col justify-between py-6">
        <div className="space-y-4">
          <ProfilePhoto />

          <Credentials />

          <Navigation />
        </div>

        <div className="space-y-2 pt-4">
          <div className="flex justify-center">
            <ThemeToggle />
          </div>

          <SocialLinks />
        </div>
      </div>
    </aside>
  );
}
