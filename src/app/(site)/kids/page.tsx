import { makeAudiencePage } from "@/lib/catalog/audiencePage";

const page = makeAudiencePage("kids");
export const generateMetadata = page.generateMetadata;
export default page.Page;
