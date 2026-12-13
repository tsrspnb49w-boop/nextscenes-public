import { buildMetadata } from "@/app/seo";
import YoungReadersCollection from "@/components/YoungReadersCollection";
export const metadata = buildMetadata({title:"Young Readers Collection | NextScenes",description:"Discover Ugo storybooks and English and French reading and activity workbook previews for young readers.",path:"/young-readers",languages:{en:"/young-readers",fr:"/fr/jeunes-lecteurs"}});
export default function Page(){return <YoungReadersCollection locale="en"/>;}
