import { buildMetadata } from "@/app/seo";
import YoungReadersCollection from "@/components/YoungReadersCollection";
export const metadata = buildMetadata({title:"Young Readers Collection | NextScenes",description:"Discover Ugo storybooks and the English reading and activity workbook preview for young readers.",path:"/young-readers",languages:{en:"/young-readers",fr:"/fr/jeunes-lecteurs"}});
export default function Page(){return <YoungReadersCollection locale="en"/>;}
