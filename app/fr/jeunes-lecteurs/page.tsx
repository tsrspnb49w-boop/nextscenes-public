import { buildMetadata } from "@/app/seo";
import YoungReadersCollection from "@/components/YoungReadersCollection";
export const metadata = buildMetadata({title:"Collection Jeunes Lecteurs | NextScenes",description:"Découvrez les histoires d’Ugo et les aperçus en français et en anglais du cahier de lecture et d’activités.",path:"/fr/jeunes-lecteurs",locale:"fr",languages:{en:"/young-readers",fr:"/fr/jeunes-lecteurs"}});
export default function Page(){return <YoungReadersCollection locale="fr"/>;}
