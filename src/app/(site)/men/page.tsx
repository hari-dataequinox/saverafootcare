import { makeAudiencePage } from "@/lib/catalog/audiencePage";

const page = makeAudiencePage("men");
export const generateMetadata = page.generateMetadata;
export default page.Page;
