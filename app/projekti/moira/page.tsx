import { StudyPage, studyMetadata } from "../study-page";

export const metadata = studyMetadata("MOIRA");

export default function Page() {
  return <StudyPage name="MOIRA" />;
}
