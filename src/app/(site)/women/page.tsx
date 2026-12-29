import { makeAudiencePage } from "@/lib/catalog/audiencePage";

const page = makeAudiencePage("women");
export const generateMetadata = page.generateMetadata;
export default page.Page;
