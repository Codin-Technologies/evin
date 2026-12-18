import { Btn, PageHero, Section } from "@/components/ui";
export default function NotFound() {
  return (<><PageHero title="Page not found" text="The page you are looking for does not exist or has moved." /><Section><Btn href="/">Back to home</Btn></Section></>);
}
